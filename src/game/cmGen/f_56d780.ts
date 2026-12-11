// 0x56d780 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56d780(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56d780;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56d780:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56d780: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56d786: push ebx
        R.push((R.esi >>> 0)); // 56d787: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56d788: mov esi, ecx
        R.push(0xc); // 56d78a: push 0xc
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x2); // 56d78c: mov word ptr [esi + 0x3e], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56d792: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56d797: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d799: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d79c: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56d79e: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56d80e; continue; } // 56d7a4: jne 0x56d80e
        pc = 0x56d7a6; continue;
      case 0x56d7a6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56d7a6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56d7aa: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 56d7b1: push eax
        R.push((R.ecx >>> 0)); // 56d7b2: push ecx
        R.push((R.ebx >>> 0)); // 56d7b3: push ebx
        R.push((R.ebx >>> 0)); // 56d7b4: push ebx
        R.push(0x9c425c); // 56d7b5: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d7ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d7bf: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56d7c2: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d7c6: lea eax, [esp + 0x108]
        R.push(0xc5); // 56d7cd: push 0xc5
        R.push((R.edx >>> 0)); // 56d7d2: push edx
        R.push((R.eax >>> 0)); // 56d7d3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56d7d4: call 0x90d130
        R.push((R.eax >>> 0)); // 56d7d9: push eax
        R.push(0x9870e8); // 56d7da: push 0x9870e8
        R.push(0xae24d0); // 56d7df: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56d7e4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56d7e9: push ebx
        R.push(0xae24d0); // 56d7ea: push 0xae24d0
        R.push(0x9870e0); // 56d7ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56d7f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56d7f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56d7fc: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 56d802: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 56d805: pop esi
        R.ebx = (R.pop()) | 0; // 56d806: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d807: add esp, 0x200
        return R.ret(0); // 56d80d: ret 
      case 0x56d80e:
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 56d80e: mov eax, dword ptr [0x9cf5bc]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 56d813: mov edx, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 56d819: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56d81a: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 56d81d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 56d820: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56d823: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 56d825: add ecx, edx
        R.push((R.ecx >>> 0)); // 56d827: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 56d828: call 0x4afd80
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d82d: mov edx, dword ptr [esi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56d833: add esp, 8
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 56d836: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d838: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 56d83e: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x56d875; continue; } // 56d840: jne 0x56d875
        pc = 0x56d842; continue;
      case 0x56d842:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56d842: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56d849: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 56d84d: push ecx
        R.push((R.edx >>> 0)); // 56d84e: push edx
        R.push((R.ebx >>> 0)); // 56d84f: push ebx
        R.push((R.ebx >>> 0)); // 56d850: push ebx
        R.push(0x9c425c); // 56d851: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d856: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d85b: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d85e: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56d865: lea ecx, [esp + 8]
        R.push(0xce); // 56d869: push 0xce
        R.push((R.eax >>> 0)); // 56d86e: push eax
        R.push((R.ecx >>> 0)); // 56d86f: push ecx
        pc = 0x56d94a; continue; // 56d870: jmp 0x56d94a
      case 0x56d875:
        R.eax = (R.m.u32(((0x9cf74c) | 0) >>> 0)) | 0; // 56d875: mov eax, dword ptr [0x9cf74c]
        R.push((R.ebx >>> 0)); // 56d87a: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56d87b: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 56d87e: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 56d881: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 56d887: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 56d88a: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 56d88c: add edx, ecx
        R.push((R.edx >>> 0)); // 56d88e: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 56d88f: call 0x4afd80
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d894: mov ecx, dword ptr [esi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56d89a: add esp, 8
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 56d89d: mov dword ptr [ecx + 6], eax
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d8a0: mov eax, dword ptr [esi + 0xa7]
        R.ecx = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 56d8a6: mov ecx, dword ptr [eax + 6]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56d8a9: cmp ecx, ebx
        if (!R.zf) { pc = 0x56d8dd; continue; } // 56d8ab: jne 0x56d8dd
        pc = 0x56d8ad; continue;
      case 0x56d8ad:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56d8ad: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56d8b4: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 56d8b8: push edx
        R.push((R.eax >>> 0)); // 56d8b9: push eax
        R.push((R.ebx >>> 0)); // 56d8ba: push ebx
        R.push((R.ebx >>> 0)); // 56d8bb: push ebx
        R.push(0x9c425c); // 56d8bc: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d8c1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d8c6: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56d8c9: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56d8d0: lea edx, [esp + 8]
        R.push(0xd7); // 56d8d4: push 0xd7
        R.push((R.ecx >>> 0)); // 56d8d9: push ecx
        R.push((R.edx >>> 0)); // 56d8da: push edx
        pc = 0x56d94a; continue; // 56d8db: jmp 0x56d94a
      case 0x56d8dd:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 56d8dd: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x56d983; continue; } // 56d8df: jne 0x56d983
        pc = 0x56d8e5; continue;
      case 0x56d8e5:
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 56d8e5: mov eax, dword ptr [0x9cf5bc]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 56d8ea: mov edx, dword ptr [0xae23d0]
        R.push(0x1); // 56d8f0: push 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 56d8f2: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 56d8f5: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 56d8f8: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 56d8fb: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 56d8fd: add ecx, edx
        R.push((R.ecx >>> 0)); // 56d8ff: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 56d900: call 0x4afd80
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d905: mov edx, dword ptr [esi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56d90b: add esp, 8
        R.m.w32(((R.edx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 56d90e: mov dword ptr [edx + 6], eax
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d911: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax + 0x6) | 0) >>> 0), (R.ebx >>> 0), 32); // 56d917: cmp dword ptr [eax + 6], ebx
        if (!R.zf) { pc = 0x56d983; continue; } // 56d91a: jne 0x56d983
        pc = 0x56d91c; continue;
      case 0x56d91c:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d91c: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56d923: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56d927: push eax
        R.push((R.ecx >>> 0)); // 56d928: push ecx
        R.push((R.ebx >>> 0)); // 56d929: push ebx
        R.push((R.ebx >>> 0)); // 56d92a: push ebx
        R.push(0x9c425c); // 56d92b: push 0x9c425c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d930: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d935: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56d938: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56d93f: lea eax, [esp + 8]
        R.push(0xe3); // 56d943: push 0xe3
        R.push((R.edx >>> 0)); // 56d948: push edx
        R.push((R.eax >>> 0)); // 56d949: push eax
        pc = 0x56d94a; continue;
      case 0x56d94a:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56d94a: call 0x90d130
        R.push((R.eax >>> 0)); // 56d94f: push eax
        R.push(0x9870e8); // 56d950: push 0x9870e8
        R.push(0xae24d0); // 56d955: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56d95a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56d95f: push ebx
        R.push(0xae24d0); // 56d960: push 0xae24d0
        R.push(0x9870e0); // 56d965: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56d96a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56d96f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56d972: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56d978: xor eax, eax
        R.esi = (R.pop()) | 0; // 56d97a: pop esi
        R.ebx = (R.pop()) | 0; // 56d97b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d97c: add esp, 0x200
        return R.ret(0); // 56d982: ret 
      case 0x56d983:
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d983: mov byte ptr [eax + 4], bl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d986: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.ecx + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d98c: mov byte ptr [ecx + 5], bl
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d98f: mov edx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d995: mov byte ptr [edx + 0xa], bl
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d998: mov eax, dword ptr [esi + 0xa7]
        R.esi = (R.pop()) | 0; // 56d99e: pop esi
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d99f: mov byte ptr [eax + 0xb], bl
        R.eax = (0x1) | 0; // 56d9a2: mov eax, 1
        R.ebx = (R.pop()) | 0; // 56d9a7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d9a8: add esp, 0x200
        return R.ret(0); // 56d9ae: ret 
      default: throw new Error(`f_56d780: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
