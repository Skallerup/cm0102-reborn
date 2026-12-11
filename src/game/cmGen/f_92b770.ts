// 0x92b770 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92b770(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92b770;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92b770:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92b770: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 92b774: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 92b77a: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 92b77c: push ebx
        R.push((R.esi >>> 0)); // 92b77d: push esi
        R.push((R.edi >>> 0)); // 92b77e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 92b77f: mov edi, ecx
        if (!R.zf) { pc = 0x92b818; continue; } // 92b781: jne 0x92b818
        pc = 0x92b787; continue;
      case 0x92b787:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 92b787: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92b78e: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 92b790: cmp eax, ebx
        if (R.zf) { pc = 0x92b796; continue; } // 92b792: je 0x92b796
        pc = 0x92b794; continue;
      case 0x92b794:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 92b794: mov dword ptr [eax], ebx
        pc = 0x92b796; continue;
      case 0x92b796:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 92b796: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 92b79d: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 92b7a4: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 92b7a6: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b7ab: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92b7ae: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 92b7b3: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92b7b5: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 92b7b8: cmp esi, ebx
        if (!R.zf) { pc = 0x92b826; continue; } // 92b7ba: jne 0x92b826
        pc = 0x92b7bc; continue;
      case 0x92b7bc:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 92b7bc: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 92b7c0: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 92b7c7: push edx
        R.push((R.eax >>> 0)); // 92b7c8: push eax
        R.push((R.ebx >>> 0)); // 92b7c9: push ebx
        R.push((R.ebx >>> 0)); // 92b7ca: push ebx
        R.push(0xad5848); // 92b7cb: push 0xad5848
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92b7d0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92b7d5: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 92b7d8: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 92b7dc: lea edx, [esp + 0x10c]
        R.push(0x9a); // 92b7e3: push 0x9a
        R.push((R.ecx >>> 0)); // 92b7e8: push ecx
        R.push((R.edx >>> 0)); // 92b7e9: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92b7ea: call 0x90d130
        R.push((R.eax >>> 0)); // 92b7ef: push eax
        R.push(0x9870e8); // 92b7f0: push 0x9870e8
        R.push(0xae24d0); // 92b7f5: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92b7fa: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92b7ff: push ebx
        R.push(0xae24d0); // 92b800: push 0xae24d0
        R.push(0x9870e0); // 92b805: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92b80a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92b80f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92b812: mov dword ptr [0xb67a34], ebx
        pc = 0x92b818; continue;
      case 0x92b818:
        R.edi = (R.pop()) | 0; // 92b818: pop edi
        R.esi = (R.pop()) | 0; // 92b819: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92b81a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 92b81c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92b81d: add esp, 0x200
        return R.ret(4); // 92b823: ret 0x10
      case 0x92b826:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92b826: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 92b82a: push eax
        R.push(0x5); // 92b82b: push 5
        R.push((R.ebx >>> 0)); // 92b82d: push ebx
        R.push(0x9); // 92b82e: push 9
        R.push(0xa); // 92b830: push 0xa
        R.push((R.ebx >>> 0)); // 92b832: push ebx
        R.push((R.esi >>> 0)); // 92b833: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 92b834: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 92b839: movsx ecx, word ptr [edi + 0x40]
        R.push(0x4); // 92b83d: push 4
        R.edi = (0x2) | 0; // 92b83f: mov edi, 2
        R.push((R.ecx >>> 0)); // 92b844: push ecx
        R.push((R.edi >>> 0)); // 92b845: push edi
        R.push(0x1); // 92b846: push 1
        R.push((R.ebx >>> 0)); // 92b848: push ebx
        R.push(0xb); // 92b849: push 0xb
        R.push(0x1); // 92b84b: push 1
        R.push((R.ebx >>> 0)); // 92b84d: push ebx
        R.push((R.esi >>> 0)); // 92b84e: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 92b84f: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92b854: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 92b857: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 92b85b: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b85f: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b863: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b867: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x3); // 92b86b: mov word ptr [esi + 0xd], 3
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x6); // 92b871: mov byte ptr [esi + 0x17], 6
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 92b875: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b87b: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 92b87f: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92b883: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 92b886: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 92b88a: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 92b88d: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 92b890: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 92b893: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 92b896: mov eax, esi
        R.edi = (R.pop()) | 0; // 92b898: pop edi
        R.esi = (R.pop()) | 0; // 92b899: pop esi
        R.ebx = (R.pop()) | 0; // 92b89a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 92b89b: add esp, 0x200
        return R.ret(4); // 92b8a1: ret 0x10
      default: throw new Error(`f_92b770: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
