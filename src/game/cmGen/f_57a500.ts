// 0x57a500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57a500:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57a500: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 57a506: push ebx
        R.push((R.esi >>> 0)); // 57a507: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57a508: mov esi, ecx
        R.push(0xc); // 57a50a: push 0xc
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x2); // 57a50c: mov word ptr [esi + 0x3e], 2
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57a512: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57a517: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a519: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a51c: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 57a51e: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x57a58e; continue; } // 57a524: jne 0x57a58e
        pc = 0x57a526; continue;
      case 0x57a526:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57a526: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57a52a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 57a531: push eax
        R.push((R.ecx >>> 0)); // 57a532: push ecx
        R.push((R.ebx >>> 0)); // 57a533: push ebx
        R.push((R.ebx >>> 0)); // 57a534: push ebx
        R.push(0x9c45f8); // 57a535: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a53a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a53f: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 57a542: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57a546: lea eax, [esp + 0x108]
        R.push(0xc1); // 57a54d: push 0xc1
        R.push((R.edx >>> 0)); // 57a552: push edx
        R.push((R.eax >>> 0)); // 57a553: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a554: call 0x90d130
        R.push((R.eax >>> 0)); // 57a559: push eax
        R.push(0x9870e8); // 57a55a: push 0x9870e8
        R.push(0xae24d0); // 57a55f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a564: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57a569: push ebx
        R.push(0xae24d0); // 57a56a: push 0xae24d0
        R.push(0x9870e0); // 57a56f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a574: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a579: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57a57c: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 57a582: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 57a585: pop esi
        R.ebx = (R.pop()) | 0; // 57a586: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a587: add esp, 0x200
        return R.ret(0); // 57a58d: ret 
      case 0x57a58e:
        R.eax = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 57a58e: mov eax, dword ptr [0x9cf6e8]
        R.edx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 57a593: mov edx, dword ptr [0xae23d0]
        R.push((R.ebx >>> 0)); // 57a599: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 57a59a: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 57a59d: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 57a5a0: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57a5a3: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 57a5a5: add ecx, edx
        R.push((R.ecx >>> 0)); // 57a5a7: push ecx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 57a5a8: call 0x4afd80
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a5ad: mov edx, dword ptr [esi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57a5b3: add esp, 8
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 57a5b6: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a5b8: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 57a5be: cmp dword ptr [eax], ebx
        if (!R.zf) { pc = 0x57a5f2; continue; } // 57a5c0: jne 0x57a5f2
        pc = 0x57a5c2; continue;
      case 0x57a5c2:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57a5c2: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 57a5c9: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 57a5cd: push ecx
        R.push((R.edx >>> 0)); // 57a5ce: push edx
        R.push((R.ebx >>> 0)); // 57a5cf: push ebx
        R.push((R.ebx >>> 0)); // 57a5d0: push ebx
        R.push(0x9c45f8); // 57a5d1: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a5d6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a5db: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57a5de: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 57a5e5: lea ecx, [esp + 8]
        R.push(0xca); // 57a5e9: push 0xca
        R.push((R.eax >>> 0)); // 57a5ee: push eax
        R.push((R.ecx >>> 0)); // 57a5ef: push ecx
        pc = 0x57a663; continue; // 57a5f0: jmp 0x57a663
      case 0x57a5f2:
        R.sub(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 0x7cf, 16); // 57a5f2: cmp word ptr [esi + 0x40], 0x7cf
        R.eax = (R.m.u32(((0x9cf6ec) | 0) >>> 0)) | 0; // 57a5f8: mov eax, dword ptr [0x9cf6ec]
        R.push((R.ebx >>> 0)); // 57a5fd: push ebx
        if (R.zf) { pc = 0x57a605; continue; } // 57a5fe: je 0x57a605
        pc = 0x57a600; continue;
      case 0x57a600:
        R.eax = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 57a600: mov eax, dword ptr [0x9cf6f0]
        pc = 0x57a605; continue;
      case 0x57a605:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 57a605: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 57a608: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 57a60b: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 57a611: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57a614: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 57a616: add edx, ecx
        R.push((R.edx >>> 0)); // 57a618: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 57a619: call 0x4afd80
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a61e: mov ecx, dword ptr [esi + 0xa7]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57a624: add esp, 8
        R.m.w32(((R.ecx + 0x6) | 0) >>> 0, (R.eax >>> 0)); // 57a627: mov dword ptr [ecx + 6], eax
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a62a: mov eax, dword ptr [esi + 0xa7]
        R.sub(R.m.u32(((R.eax + 0x6) | 0) >>> 0), (R.ebx >>> 0), 32); // 57a630: cmp dword ptr [eax + 6], ebx
        if (!R.zf) { pc = 0x57a69c; continue; } // 57a633: jne 0x57a69c
        pc = 0x57a635; continue;
      case 0x57a635:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 57a635: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 57a63c: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 57a640: push edx
        R.push((R.eax >>> 0)); // 57a641: push eax
        R.push((R.ebx >>> 0)); // 57a642: push ebx
        R.push((R.ebx >>> 0)); // 57a643: push ebx
        R.push(0x9c45f8); // 57a644: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a649: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a64e: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 57a651: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 57a658: lea edx, [esp + 8]
        R.push(0xd5); // 57a65c: push 0xd5
        R.push((R.ecx >>> 0)); // 57a661: push ecx
        R.push((R.edx >>> 0)); // 57a662: push edx
        pc = 0x57a663; continue;
      case 0x57a663:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a663: call 0x90d130
        R.push((R.eax >>> 0)); // 57a668: push eax
        R.push(0x9870e8); // 57a669: push 0x9870e8
        R.push(0xae24d0); // 57a66e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a673: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57a678: push ebx
        R.push(0xae24d0); // 57a679: push 0xae24d0
        R.push(0x9870e0); // 57a67e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a683: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a688: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57a68b: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57a691: xor eax, eax
        R.esi = (R.pop()) | 0; // 57a693: pop esi
        R.ebx = (R.pop()) | 0; // 57a694: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a695: add esp, 0x200
        return R.ret(0); // 57a69b: ret 
      case 0x57a69c:
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a69c: mov byte ptr [eax + 4], bl
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a69f: mov eax, dword ptr [esi + 0xa7]
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a6a5: mov byte ptr [eax + 5], bl
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a6a8: mov ecx, dword ptr [esi + 0xa7]
        R.eax = (0x1) | 0; // 57a6ae: mov eax, 1
        R.m.w8(((R.ecx + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a6b3: mov byte ptr [ecx + 0xa], bl
        R.edx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57a6b6: mov edx, dword ptr [esi + 0xa7]
        R.esi = (R.pop()) | 0; // 57a6bc: pop esi
        R.m.w8(((R.edx + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a6bd: mov byte ptr [edx + 0xb], bl
        R.ebx = (R.pop()) | 0; // 57a6c0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a6c1: add esp, 0x200
        return R.ret(0); // 57a6c7: ret 
      default: throw new Error(`f_57a500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
