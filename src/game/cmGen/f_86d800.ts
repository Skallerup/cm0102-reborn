// 0x86d800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4cf5a0=1tc, 54a110=0t, 58e340=3tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86d800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86d800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x86d800:
        R.push(0xffffffff); // 86d800: push -1
        R.push(0x962d7b); // 86d802: push 0x962d7b
        R.eax = (0) | 0; // 86d807: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86d80d: push eax
        /* fs */ // 86d80e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x240, 32)) | 0; // 86d815: sub esp, 0x240
        R.push((R.ebx >>> 0)); // 86d81b: push ebx
        R.push((R.ebp >>> 0)); // 86d81c: push ebp
        R.ebx = ((R.ecx >>> 0)) | 0; // 86d81d: mov ebx, ecx
        R.push((R.esi >>> 0)); // 86d81f: push esi
        R.push((R.edi >>> 0)); // 86d820: push edi
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86d821: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86d825: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 86d82a: mov esi, dword ptr [esp + 0x260]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 86d831: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 86d837: push esi
        R.m.w32(((R.esp + 0x25c) | 0) >>> 0, 0x0); // 86d838: mov dword ptr [esp + 0x25c], 0
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 86d843: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86d848: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 86d84a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x86d8e7; continue; } // 86d84f: je 0x86d8e7
        pc = 0x86d855; continue;
      case 0x86d855:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 86d855: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 86d858: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 86d85e: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 86d860: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 86d863: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86d866: add ecx, eax
        R.edi = (((R.edx + R.ecx * 4) | 0)) | 0; // 86d868: lea edi, [edx + ecx*4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86d86b: test edi, edi
        if (R.zf) { pc = 0x86d94e; continue; } // 86d86d: je 0x86d94e
        pc = 0x86d873; continue;
      case 0x86d873:
        R.ebp = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 86d873: mov ebp, dword ptr [edi + 0xcf]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86d879: test ebp, ebp
        if (R.zf) { pc = 0x86d94e; continue; } // 86d87b: je 0x86d94e
        pc = 0x86d881; continue;
      case 0x86d881:
        R.eax = (((R.esp + 0x48) | 0)) | 0; // 86d881: lea eax, [esp + 0x48]
        R.push(0xae2c90); // 86d885: push 0xae2c90
        R.push((R.eax >>> 0)); // 86d88a: push eax
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86d88b: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86d88f: call 0x417c10
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d894: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 86d896: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x68); // 86d899: mov byte ptr [esp + 0x1c], 0x68
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86d89e: mov ecx, dword ptr [edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 86d8a0: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.edx >>> 0)); // 86d8a4: mov dword ptr [esp + 0x1d], edx
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 86d8a8: mov ecx, dword ptr [eax + 0x33]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 86d8ab: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x21) | 0) >>> 0, (R.ecx >>> 0)); // 86d8ae: mov dword ptr [esp + 0x21], ecx
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86d8b2: mov ecx, dword ptr [esi + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 86d8b5: mov eax, dword ptr [edx + 0x33]
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.eax >>> 0)); // 86d8b8: mov dword ptr [esp + 0x25], eax
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 86d8bc: mov edx, dword ptr [ecx + 0x33]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86d8bf: lea eax, [esp + 0x10]
        R.m.w32(((R.esp + 0x29) | 0) >>> 0, (R.edx >>> 0)); // 86d8c3: mov dword ptr [esp + 0x29], edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86d8c7: test eax, eax
        if (R.zf) { pc = 0x86d8eb; continue; } // 86d8c9: je 0x86d8eb
        pc = 0x86d8cb; continue;
      case 0x86d8cb:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86d8cb: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86d8ce: mov edx, dword ptr [ebx + 0xc]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 86d8d1: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86d8d4: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 86d8d8: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86d8d9: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d8db: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d8de: push edx
        R.push((R.eax >>> 0)); // 86d8df: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d8e0: call 0x58e340
        pc = 0x86d94e; continue; // 86d8e5: jmp 0x86d94e
      case 0x86d8e7:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86d8e7: xor edi, edi
        pc = 0x86d94e; continue; // 86d8e9: jmp 0x86d94e
      case 0x86d8eb:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86d8eb: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x150) | 0)) | 0; // 86d8ef: lea ecx, [esp + 0x150]
        R.push((R.eax >>> 0)); // 86d8f6: push eax
        R.push((R.ecx >>> 0)); // 86d8f7: push ecx
        R.push(0x0); // 86d8f8: push 0
        R.push(0x0); // 86d8fa: push 0
        R.push(0xa83b78); // 86d8fc: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d901: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d906: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 86d909: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 86d90d: lea eax, [esp + 0x150]
        R.push(0x1010); // 86d914: push 0x1010
        R.push((R.edx >>> 0)); // 86d919: push edx
        R.push((R.eax >>> 0)); // 86d91a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d91b: call 0x90d130
        R.push((R.eax >>> 0)); // 86d920: push eax
        R.push(0x9870e8); // 86d921: push 0x9870e8
        R.push(0xae24d0); // 86d926: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d92b: call 0x944c9f
        R.push(0x0); // 86d930: push 0
        R.push(0xae24d0); // 86d932: push 0xae24d0
        R.push(0x9870e0); // 86d937: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d93c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d941: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86d944: mov dword ptr [0xb67a34], 0
        pc = 0x86d94e; continue;
      case 0x86d94e:
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 86d94e: lea ecx, [esp + 0x48]
        R.push(0xae2c90); // 86d952: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86d957: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86d958: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86d95c: call 0x417c10
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 86d961: test edi, edi
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x67); // 86d963: mov byte ptr [esp + 0x1c], 0x67
        if (R.zf) { pc = 0x86d972; continue; } // 86d968: je 0x86d972
        pc = 0x86d96a; continue;
      case 0x86d96a:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86d96a: mov edx, dword ptr [edi]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 86d96c: mov dword ptr [esp + 0x18], edx
        pc = 0x86d97a; continue; // 86d970: jmp 0x86d97a
      case 0x86d972:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 86d972: mov dword ptr [esp + 0x18], 0xffffffff
        pc = 0x86d97a; continue;
      case 0x86d97a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86d97a: test esi, esi
        if (R.zf) { pc = 0x86d9a1; continue; } // 86d97c: je 0x86d9a1
        pc = 0x86d97e; continue;
      case 0x86d97e:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 86d97e: lea eax, [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86d982: test eax, eax
        if (R.zf) { pc = 0x86d9a1; continue; } // 86d984: je 0x86d9a1
        pc = 0x86d986; continue;
      case 0x86d986:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d986: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 86d988: mov edx, dword ptr [ebx + 0xc]
        R.eax = (((R.edx + R.ecx * 8) | 0)) | 0; // 86d98b: lea eax, [edx + ecx*8]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86d98e: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 86d992: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86d993: mov ecx, dword ptr [ebx]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86d995: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86d998: push edx
        R.push((R.eax >>> 0)); // 86d999: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86d99a: call 0x58e340
        pc = 0x86da04; continue; // 86d99f: jmp 0x86da04
      case 0x86d9a1:
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 86d9a1: lea eax, [esp + 0x150]
        R.ecx = (((R.esp + 0x50) | 0)) | 0; // 86d9a8: lea ecx, [esp + 0x50]
        R.push((R.eax >>> 0)); // 86d9ac: push eax
        R.push((R.ecx >>> 0)); // 86d9ad: push ecx
        R.push(0x0); // 86d9ae: push 0
        R.push(0x0); // 86d9b0: push 0
        R.push(0xa83b78); // 86d9b2: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86d9b7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86d9bc: add esp, 0x14
        R.edx = (((R.esp + 0x150) | 0)) | 0; // 86d9bf: lea edx, [esp + 0x150]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86d9c6: lea eax, [esp + 0x50]
        R.push(0x1010); // 86d9ca: push 0x1010
        R.push((R.edx >>> 0)); // 86d9cf: push edx
        R.push((R.eax >>> 0)); // 86d9d0: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86d9d1: call 0x90d130
        R.push((R.eax >>> 0)); // 86d9d6: push eax
        R.push(0x9870e8); // 86d9d7: push 0x9870e8
        R.push(0xae24d0); // 86d9dc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86d9e1: call 0x944c9f
        R.push(0x0); // 86d9e6: push 0
        R.push(0xae24d0); // 86d9e8: push 0xae24d0
        R.push(0x9870e0); // 86d9ed: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86d9f2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86d9f7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86d9fa: mov dword ptr [0xb67a34], 0
        pc = 0x86da04; continue;
      case 0x86da04:
        R.ecx = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 86da04: mov ecx, dword ptr [esp + 0x250]
        R.edi = (R.pop()) | 0; // 86da0b: pop edi
        R.esi = (R.pop()) | 0; // 86da0c: pop esi
        R.ebp = (R.pop()) | 0; // 86da0d: pop ebp
        R.ebx = (R.pop()) | 0; // 86da0e: pop ebx
        /* fs */ // 86da0f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24c, 32)) | 0; // 86da16: add esp, 0x24c
        return R.ret(1); // 86da1c: ret 4
      default: throw new Error(`f_86d800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
