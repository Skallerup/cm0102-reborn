// 0x58e9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e9b0=3tc, 5e8290=0, 66f4e0=0, 68d1b0=0t, 68d1f0=1tc, 90d130=0, 944c9f=7, 944cff=5t, 945a09=7, 945b00=2, 945bfe=7t, 945ce6=7t, 946a22=0, 946aae=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58e9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58e9b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58e9b0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 58e9b0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 58e9b6: push ebx
        R.push((R.ebp >>> 0)); // 58e9b7: push ebp
        R.push((R.esi >>> 0)); // 58e9b8: push esi
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 58e9b9: mov esi, dword ptr [esp + 0x220]
        R.push((R.edi >>> 0)); // 58e9c0: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 58e9c1: mov edi, ecx
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 58e9c3: mov eax, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 58e9c6: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 58e9c8: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58e9cb: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58e9d0: test eax, eax
        if (R.zf) { pc = 0x58eae3; continue; } // 58e9d2: je 0x58eae3
        pc = 0x58e9d8; continue;
      case 0x58e9d8:
        R.ecx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 58e9d8: mov ecx, dword ptr [esi + 2]
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 58e9db: mov ebx, dword ptr [esp + 0x21c]
        R.ebp = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 58e9e2: mov ebp, dword ptr [esp + 0x220]
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 58e9e9: mov dword ptr [esi + 0xa], ecx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58e9ec: mov eax, dword ptr [ebx]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58e9ee: cmp eax, -1
        if (!R.zf) { pc = 0x58eb63; continue; } // 58e9f1: jne 0x58eb63
        pc = 0x58e9f7; continue;
      case 0x58e9f7:
        R.sub(R.m.u32(((R.ebp) | 0) >>> 0), 0xffffffff, 32); // 58e9f7: cmp dword ptr [ebp], -1
        if (!R.zf) { pc = 0x58eb63; continue; } // 58e9fb: jne 0x58eb63
        pc = 0x58ea01; continue;
      case 0x58ea01:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58ea01: mov edx, dword ptr [edi]
        R.push(0x9c79b0); // 58ea03: push 0x9c79b0
        R.push((R.edx >>> 0)); // 58ea08: push edx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58ea09: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58ea0e: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58ea10: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58ea13: test esi, esi
        if (!R.zf) { pc = 0x58ea4e; continue; } // 58ea15: jne 0x58ea4e
        pc = 0x58ea17; continue;
      case 0x58ea17:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ea17: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58ea1b: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 58ea22: push eax
        R.push((R.ecx >>> 0)); // 58ea23: push ecx
        R.push((R.esi >>> 0)); // 58ea24: push esi
        R.push((R.esi >>> 0)); // 58ea25: push esi
        R.push(0x9c7540); // 58ea26: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ea2b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ea30: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58ea33: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58ea37: lea eax, [esp + 0x118]
        R.push(0x9c7980); // 58ea3e: push 0x9c7980
        R.push(0x132); // 58ea43: push 0x132
        R.push((R.edx >>> 0)); // 58ea48: push edx
        pc = 0x58ee8d; continue; // 58ea49: jmp 0x58ee8d
      case 0x58ea4e:
        R.push(0x2); // 58ea4e: push 2
        R.push(0x0); // 58ea50: push 0
        R.push((R.esi >>> 0)); // 58ea52: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58ea53: call 0x946a22
        R.push((R.esi >>> 0)); // 58ea58: push esi
        R.call(0x946aae, { n: 4, thisEcx: false, calleeClean: false }); // 58ea59: call 0x946aae
        R.ecx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 58ea5e: mov ecx, dword ptr [esp + 0x234]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58ea65: add esp, 0x10
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 58ea68: mov dword ptr [ebx], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58ea6a: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 58ea6f: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58ea71: test ebx, ebx
        if (R.zf) { pc = 0x58eada; continue; } // 58ea73: je 0x58eada
        pc = 0x58ea75; continue;
      case 0x58ea75:
        R.push((R.esi >>> 0)); // 58ea75: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 58ea76: call 0x946aae
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 58ea7b: mov dword ptr [ebp], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58ea7e: mov ecx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58ea81: push esi
        R.push(0x1); // 58ea82: push 1
        R.push((R.ecx >>> 0)); // 58ea84: push ecx
        R.push((R.ebx >>> 0)); // 58ea85: push ebx
        R.call(0x945ce6, { n: 5, thisEcx: true, calleeClean: false }); // 58ea86: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ea8b: add esp, 0x14
        R.sub((R.eax >>> 0), 0x1, 32); // 58ea8e: cmp eax, 1
        if (!R.zf) { pc = 0x58eaf0; continue; } // 58ea91: jne 0x58eaf0
        pc = 0x58ea93; continue;
      case 0x58ea93:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58ea93: mov ecx, dword ptr [esp + 0x224]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58ea9a: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 58ea9f: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58eaa1: test ebx, ebx
        if (R.zf) { pc = 0x58eab7; continue; } // 58eaa3: je 0x58eab7
        pc = 0x58eaa5; continue;
      case 0x58eaa5:
        R.push((R.esi >>> 0)); // 58eaa5: push esi
        R.call(0x946aae, { n: 1, thisEcx: false, calleeClean: false }); // 58eaa6: call 0x946aae
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58eaab: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 58eaae: add eax, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 58eab1: mov dword ptr [esp + 0x10], eax
        pc = 0x58eabf; continue; // 58eab5: jmp 0x58eabf
      case 0x58eab7:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 58eab7: mov dword ptr [esp + 0x10], 0xffffffff
        pc = 0x58eabf; continue;
      case 0x58eabf:
        R.push((R.esi >>> 0)); // 58eabf: push esi
        R.push(0x1); // 58eac0: push 1
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58eac2: lea edx, [esp + 0x18]
        R.push(0x4); // 58eac6: push 4
        R.push((R.edx >>> 0)); // 58eac8: push edx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58eac9: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58eace: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58ead1: cmp eax, 1
        if (!R.zf) { pc = 0x58eb2a; continue; } // 58ead4: jne 0x58eb2a
        pc = 0x58ead6; continue;
      case 0x58ead6:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58ead6: test ebx, ebx
        if (!R.zf) { pc = 0x58ea75; continue; } // 58ead8: jne 0x58ea75
        pc = 0x58eada; continue;
      case 0x58eada:
        R.push((R.esi >>> 0)); // 58eada: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 58eadb: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58eae0: add esp, 4
        pc = 0x58eae3; continue;
      case 0x58eae3:
        R.edi = (R.pop()) | 0; // 58eae3: pop edi
        R.esi = (R.pop()) | 0; // 58eae4: pop esi
        R.ebp = (R.pop()) | 0; // 58eae5: pop ebp
        R.ebx = (R.pop()) | 0; // 58eae6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58eae7: add esp, 0x208
        return R.ret(3); // 58eaed: ret 0xc
      case 0x58eaf0:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58eaf0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58eaf7: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58eafb: push eax
        R.push((R.ecx >>> 0)); // 58eafc: push ecx
        R.push(0x0); // 58eafd: push 0
        R.push(0x0); // 58eaff: push 0
        R.push(0x9c7540); // 58eb01: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58eb06: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58eb0b: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58eb0e: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58eb15: lea eax, [esp + 0x18]
        R.push(0x9c7880); // 58eb19: push 0x9c7880
        R.push(0x146); // 58eb1e: push 0x146
        R.push((R.edx >>> 0)); // 58eb23: push edx
        R.push((R.eax >>> 0)); // 58eb24: push eax
        pc = 0x58f0ab; continue; // 58eb25: jmp 0x58f0ab
      case 0x58eb2a:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58eb2a: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58eb31: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58eb35: push ecx
        R.push((R.edx >>> 0)); // 58eb36: push edx
        R.push(0x0); // 58eb37: push 0
        R.push(0x0); // 58eb39: push 0
        R.push(0x9c7540); // 58eb3b: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58eb40: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58eb45: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58eb48: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58eb4f: lea ecx, [esp + 0x18]
        R.push(0x9c784c); // 58eb53: push 0x9c784c
        R.push(0x15d); // 58eb58: push 0x15d
        R.push((R.eax >>> 0)); // 58eb5d: push eax
        pc = 0x58f0aa; continue; // 58eb5e: jmp 0x58f0aa
      case 0x58eb63:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58eb63: cmp eax, -1
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58eb66: mov eax, dword ptr [ebp]
        if (R.zf) { pc = 0x58ecae; continue; } // 58eb69: je 0x58ecae
        pc = 0x58eb6f; continue;
      case 0x58eb6f:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58eb6f: cmp eax, -1
        if (!R.zf) { pc = 0x58ecb7; continue; } // 58eb72: jne 0x58ecb7
        pc = 0x58eb78; continue;
      case 0x58eb78:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58eb78: mov edx, dword ptr [edi]
        R.push(0x9c7848); // 58eb7a: push 0x9c7848
        R.push((R.edx >>> 0)); // 58eb7f: push edx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58eb80: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58eb85: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58eb87: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58eb8a: test esi, esi
        if (!R.zf) { pc = 0x58ebc5; continue; } // 58eb8c: jne 0x58ebc5
        pc = 0x58eb8e; continue;
      case 0x58eb8e:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58eb8e: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58eb95: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58eb99: push eax
        R.push((R.ecx >>> 0)); // 58eb9a: push ecx
        R.push((R.esi >>> 0)); // 58eb9b: push esi
        R.push((R.esi >>> 0)); // 58eb9c: push esi
        R.push(0x9c7540); // 58eb9d: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58eba2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58eba7: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58ebaa: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ebb1: lea eax, [esp + 0x18]
        R.push(0x9c781c); // 58ebb5: push 0x9c781c
        R.push(0x16f); // 58ebba: push 0x16f
        R.push((R.edx >>> 0)); // 58ebbf: push edx
        pc = 0x58ee8d; continue; // 58ebc0: jmp 0x58ee8d
      case 0x58ebc5:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58ebc5: mov ecx, dword ptr [ebx]
        R.push(0x0); // 58ebc7: push 0
        R.push((R.ecx >>> 0)); // 58ebc9: push ecx
        R.push((R.esi >>> 0)); // 58ebca: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58ebcb: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58ebd0: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58ebd3: test eax, eax
        if (R.zf) { pc = 0x58ec11; continue; } // 58ebd5: je 0x58ec11
        pc = 0x58ebd7; continue;
      case 0x58ebd7:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58ebd7: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ebde: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 58ebe2: push edx
        R.push((R.eax >>> 0)); // 58ebe3: push eax
        R.push(0x0); // 58ebe4: push 0
        R.push(0x0); // 58ebe6: push 0
        R.push(0x9c7540); // 58ebe8: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ebed: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ebf2: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58ebf5: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58ebfc: lea edx, [esp + 0x18]
        R.push(0x9c77e8); // 58ec00: push 0x9c77e8
        R.push(0x176); // 58ec05: push 0x176
        R.push((R.ecx >>> 0)); // 58ec0a: push ecx
        R.push((R.edx >>> 0)); // 58ec0b: push edx
        pc = 0x58f0ab; continue; // 58ec0c: jmp 0x58f0ab
      case 0x58ec11:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58ec11: mov ecx, dword ptr [esp + 0x224]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58ec18: call 0x68d1b0
        R.ebp = ((R.eax >>> 0)) | 0; // 58ec1d: mov ebp, eax
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58ec1f: mov eax, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58ec22: push esi
        R.push(0x1); // 58ec23: push 1
        R.push((R.eax >>> 0)); // 58ec25: push eax
        R.push((R.ebp >>> 0)); // 58ec26: push ebp
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58ec27: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58ec2c: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58ec2f: cmp eax, 1
        if (R.zf) { pc = 0x58ec6d; continue; } // 58ec32: je 0x58ec6d
        pc = 0x58ec34; continue;
      case 0x58ec34:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58ec34: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58ec3b: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58ec3f: push ecx
        R.push((R.edx >>> 0)); // 58ec40: push edx
        R.push(0x0); // 58ec41: push 0
        R.push(0x0); // 58ec43: push 0
        R.push(0x9c7540); // 58ec45: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ec4a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ec4f: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58ec52: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58ec59: lea ecx, [esp + 0x18]
        R.push(0x9c77bc); // 58ec5d: push 0x9c77bc
        R.push(0x181); // 58ec62: push 0x181
        R.push((R.eax >>> 0)); // 58ec67: push eax
        pc = 0x58f0aa; continue; // 58ec68: jmp 0x58f0aa
      case 0x58ec6d:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 58ec6d: mov eax, dword ptr [esp + 0x220]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 58ec74: mov edx, dword ptr [ebx]
        R.push((R.esi >>> 0)); // 58ec76: push esi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 58ec77: mov dword ptr [eax], edx
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 58ec79: call 0x945a09
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 58ec7e: mov esi, dword ptr [esp + 0x228]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58ec85: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 58ec88: mov ecx, esi
        R.push((R.ebp >>> 0)); // 58ec8a: push ebp
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 58ec8b: call 0x68d1f0
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 58ec90: mov ecx, dword ptr [esp + 0x220]
        R.push((R.esi >>> 0)); // 58ec97: push esi
        R.push((R.ecx >>> 0)); // 58ec98: push ecx
        R.push((R.ebx >>> 0)); // 58ec99: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 58ec9a: mov ecx, edi
        R.call(0x58e9b0, { n: 3, thisEcx: true, calleeClean: true }); // 58ec9c: call 0x58e9b0
        R.edi = (R.pop()) | 0; // 58eca1: pop edi
        R.esi = (R.pop()) | 0; // 58eca2: pop esi
        R.ebp = (R.pop()) | 0; // 58eca3: pop ebp
        R.ebx = (R.pop()) | 0; // 58eca4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58eca5: add esp, 0x208
        return R.ret(3); // 58ecab: ret 0xc
      case 0x58ecae:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58ecae: cmp eax, -1
        if (R.zf) { pc = 0x58eae3; continue; } // 58ecb1: je 0x58eae3
        pc = 0x58ecb7; continue;
      case 0x58ecb7:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58ecb7: mov edx, dword ptr [edi]
        R.push(0x9c7848); // 58ecb9: push 0x9c7848
        R.push((R.edx >>> 0)); // 58ecbe: push edx
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 58ecbf: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 58ecc4: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58ecc6: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 58ecc9: test esi, esi
        if (!R.zf) { pc = 0x58ed04; continue; } // 58eccb: jne 0x58ed04
        pc = 0x58eccd; continue;
      case 0x58eccd:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58eccd: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58ecd4: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58ecd8: push eax
        R.push((R.ecx >>> 0)); // 58ecd9: push ecx
        R.push((R.esi >>> 0)); // 58ecda: push esi
        R.push((R.esi >>> 0)); // 58ecdb: push esi
        R.push(0x9c7540); // 58ecdc: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ece1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ece6: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58ece9: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ecf0: lea eax, [esp + 0x18]
        R.push(0x9c781c); // 58ecf4: push 0x9c781c
        R.push(0x199); // 58ecf9: push 0x199
        R.push((R.edx >>> 0)); // 58ecfe: push edx
        pc = 0x58ee8d; continue; // 58ecff: jmp 0x58ee8d
      case 0x58ed04:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58ed04: mov ecx, dword ptr [esp + 0x224]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58ed0b: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 58ed10: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58ed12: test ebx, ebx
        if (R.zf) { pc = 0x58eada; continue; } // 58ed14: je 0x58eada
        pc = 0x58ed1a; continue;
      case 0x58ed1a:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58ed1a: mov ecx, dword ptr [ebp]
        R.push(0x0); // 58ed1d: push 0
        R.push((R.ecx >>> 0)); // 58ed1f: push ecx
        R.push((R.esi >>> 0)); // 58ed20: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58ed21: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58ed26: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58ed29: test eax, eax
        if (!R.zf) { pc = 0x58ee59; continue; } // 58ed2b: jne 0x58ee59
        pc = 0x58ed31; continue;
      case 0x58ed31:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58ed31: mov edx, dword ptr [edi + 4]
        R.push(0x1); // 58ed34: push 1
        R.push((R.edx >>> 0)); // 58ed36: push edx
        R.push((R.esi >>> 0)); // 58ed37: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58ed38: call 0x946a22
        R.push((R.esi >>> 0)); // 58ed3d: push esi
        R.push(0x1); // 58ed3e: push 1
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 58ed40: lea eax, [esp + 0x24]
        R.push(0x4); // 58ed44: push 4
        R.push((R.eax >>> 0)); // 58ed46: push eax
        R.call(0x945bfe, { n: 7, thisEcx: true, calleeClean: false }); // 58ed47: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58ed4c: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58ed4f: cmp eax, 1
        if (!R.zf) { pc = 0x58eeed; continue; } // 58ed52: jne 0x58eeed
        pc = 0x58ed58; continue;
      case 0x58ed58:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58ed58: mov eax, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 58ed5c: cmp eax, -1
        if (R.zf) { pc = 0x58edbc; continue; } // 58ed5f: je 0x58edbc
        pc = 0x58ed61; continue;
      case 0x58ed61:
        R.push(0x0); // 58ed61: push 0
        R.push((R.eax >>> 0)); // 58ed63: push eax
        R.push((R.esi >>> 0)); // 58ed64: push esi
        R.call(0x946a22, { n: 3, thisEcx: false, calleeClean: false }); // 58ed65: call 0x946a22
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 58ed6a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58ed6d: test eax, eax
        if (!R.zf) { pc = 0x58ef5b; continue; } // 58ed6f: jne 0x58ef5b
        pc = 0x58ed75; continue;
      case 0x58ed75:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58ed75: mov ecx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58ed78: push esi
        R.push(0x1); // 58ed79: push 1
        R.push((R.ecx >>> 0)); // 58ed7b: push ecx
        R.push((R.ebx >>> 0)); // 58ed7c: push ebx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58ed7d: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58ed82: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58ed85: cmp eax, 1
        if (!R.zf) { pc = 0x58ef95; continue; } // 58ed88: jne 0x58ef95
        pc = 0x58ed8e; continue;
      case 0x58ed8e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 58ed8e: mov edx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 58ed92: push esi
        R.push((R.eax >>> 0)); // 58ed93: push eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ed94: lea eax, [esp + 0x18]
        R.push(0x4); // 58ed98: push 4
        R.push((R.eax >>> 0)); // 58ed9a: push eax
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 58ed9b: mov dword ptr [ebp], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 58ed9e: mov dword ptr [esp + 0x20], 0xffffffff
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58eda6: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58edab: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58edae: cmp eax, 1
        if (!R.zf) { pc = 0x58efcf; continue; } // 58edb1: jne 0x58efcf
        pc = 0x58edb7; continue;
      case 0x58edb7:
        pc = 0x58ee3e; continue; // 58edb7: jmp 0x58ee3e
      case 0x58edbc:
        R.push(0x2); // 58edbc: push 2
        R.push(0x0); // 58edbe: push 0
        R.push((R.esi >>> 0)); // 58edc0: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58edc1: call 0x946a22
        R.push((R.esi >>> 0)); // 58edc6: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 58edc7: call 0x946aae
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58edcc: mov ecx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 58edcf: push esi
        R.push(0x1); // 58edd0: push 1
        R.push((R.ecx >>> 0)); // 58edd2: push ecx
        R.push((R.ebx >>> 0)); // 58edd3: push ebx
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 58edd4: mov dword ptr [esp + 0x34], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0xffffffff); // 58edd8: mov dword ptr [esp + 0x30], 0xffffffff
        R.call(0x945ce6, { n: 8, thisEcx: true, calleeClean: false }); // 58ede0: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 58ede5: add esp, 0x20
        R.sub((R.eax >>> 0), 0x1, 32); // 58ede8: cmp eax, 1
        if (!R.zf) { pc = 0x58f008; continue; } // 58edeb: jne 0x58f008
        pc = 0x58edf1; continue;
      case 0x58edf1:
        R.push((R.esi >>> 0)); // 58edf1: push esi
        R.push((R.eax >>> 0)); // 58edf2: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58edf3: lea edx, [esp + 0x18]
        R.push(0x4); // 58edf7: push 4
        R.push((R.edx >>> 0)); // 58edf9: push edx
        R.call(0x945ce6, { n: 4, thisEcx: true, calleeClean: false }); // 58edfa: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 58edff: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 58ee02: cmp eax, 1
        if (!R.zf) { pc = 0x58f03f; continue; } // 58ee05: jne 0x58f03f
        pc = 0x58ee0b; continue;
      case 0x58ee0b:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 58ee0b: mov eax, dword ptr [ebp]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58ee0e: mov edx, dword ptr [edi + 4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 58ee11: add eax, edx
        R.push(0x0); // 58ee13: push 0
        R.push((R.eax >>> 0)); // 58ee15: push eax
        R.push((R.esi >>> 0)); // 58ee16: push esi
        R.call(0x946a22, { n: 0, thisEcx: false, calleeClean: false }); // 58ee17: call 0x946a22
        R.push((R.esi >>> 0)); // 58ee1c: push esi
        R.push(0x1); // 58ee1d: push 1
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 58ee1f: lea ecx, [esp + 0x28]
        R.push(0x4); // 58ee23: push 4
        R.push((R.ecx >>> 0)); // 58ee25: push ecx
        R.call(0x945ce6, { n: 7, thisEcx: true, calleeClean: false }); // 58ee26: call 0x945ce6
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58ee2b: add esp, 0x1c
        R.sub((R.eax >>> 0), 0x1, 32); // 58ee2e: cmp eax, 1
        if (!R.zf) { pc = 0x58f076; continue; } // 58ee31: jne 0x58f076
        pc = 0x58ee37; continue;
      case 0x58ee37:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 58ee37: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.ebp) | 0) >>> 0, (R.edx >>> 0)); // 58ee3b: mov dword ptr [ebp], edx
        pc = 0x58ee3e; continue;
      case 0x58ee3e:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 58ee3e: mov ecx, dword ptr [esp + 0x224]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 58ee45: call 0x68d1b0
        R.ebx = ((R.eax >>> 0)) | 0; // 58ee4a: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 58ee4c: test ebx, ebx
        if (!R.zf) { pc = 0x58ed1a; continue; } // 58ee4e: jne 0x58ed1a
        pc = 0x58ee54; continue;
      case 0x58ee54:
        pc = 0x58eada; continue; // 58ee54: jmp 0x58eada
      case 0x58ee59:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58ee59: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58ee60: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58ee64: push eax
        R.push((R.ecx >>> 0)); // 58ee65: push ecx
        R.push(0x0); // 58ee66: push 0
        R.push(0x0); // 58ee68: push 0
        R.push(0x9c7540); // 58ee6a: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ee6f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ee74: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58ee77: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ee7e: lea eax, [esp + 0x18]
        R.push(0x9c7788); // 58ee82: push 0x9c7788
        R.push(0x1a3); // 58ee87: push 0x1a3
        R.push((R.edx >>> 0)); // 58ee8c: push edx
        pc = 0x58ee8d; continue;
      case 0x58ee8d:
        R.push((R.eax >>> 0)); // 58ee8d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58ee8e: call 0x90d130
        R.push((R.eax >>> 0)); // 58ee93: push eax
        R.push(0x9a8120); // 58ee94: push 0x9a8120
        R.push(0xae24d0); // 58ee99: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58ee9e: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58eea3: add esp, 0x1c
        R.push(0x9c7774); // 58eea6: push 0x9c7774
        R.push(0xae28bc); // 58eeab: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58eeb0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58eeb5: add esp, 8
        R.push(0xae24d0); // 58eeb8: push 0xae24d0
        R.push(0x9c7680); // 58eebd: push 0x9c7680
        R.push(0xae26c4); // 58eec2: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58eec7: call 0x66f4e0
        R.push(0x0); // 58eecc: push 0
        R.push(0xae26c4); // 58eece: push 0xae26c4
        R.push(0xae28bc); // 58eed3: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 58eed8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 58eedd: add esp, 0x18
        R.edi = (R.pop()) | 0; // 58eee0: pop edi
        R.esi = (R.pop()) | 0; // 58eee1: pop esi
        R.ebp = (R.pop()) | 0; // 58eee2: pop ebp
        R.ebx = (R.pop()) | 0; // 58eee3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58eee4: add esp, 0x208
        return R.ret(3); // 58eeea: ret 0xc
      case 0x58eeed:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58eeed: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58eef4: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58eef8: push ecx
        R.push((R.edx >>> 0)); // 58eef9: push edx
        R.push(0x0); // 58eefa: push 0
        R.push(0x0); // 58eefc: push 0
        R.push(0x9c7540); // 58eefe: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ef03: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ef08: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58ef0b: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58ef12: lea ecx, [esp + 0x18]
        R.push(0x9c764c); // 58ef16: push 0x9c764c
        R.push(0x1ac); // 58ef1b: push 0x1ac
        R.push((R.eax >>> 0)); // 58ef20: push eax
        R.push((R.ecx >>> 0)); // 58ef21: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58ef22: call 0x90d130
        R.push((R.eax >>> 0)); // 58ef27: push eax
        R.push(0x9a8120); // 58ef28: push 0x9a8120
        R.push(0xae24d0); // 58ef2d: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58ef32: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58ef37: add esp, 0x1c
        R.push(0x9c7970); // 58ef3a: push 0x9c7970
        R.push(0xae28bc); // 58ef3f: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58ef44: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58ef49: add esp, 8
        R.push(0xae24d0); // 58ef4c: push 0xae24d0
        R.push(0x9c78b0); // 58ef51: push 0x9c78b0
        pc = 0x58f0df; continue; // 58ef56: jmp 0x58f0df
      case 0x58ef5b:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58ef5b: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58ef62: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 58ef66: push edx
        R.push((R.eax >>> 0)); // 58ef67: push eax
        R.push(0x0); // 58ef68: push 0
        R.push(0x0); // 58ef6a: push 0
        R.push(0x9c7540); // 58ef6c: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58ef71: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58ef76: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58ef79: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58ef80: lea edx, [esp + 0x18]
        R.push(0x9c7614); // 58ef84: push 0x9c7614
        R.push(0x1b7); // 58ef89: push 0x1b7
        R.push((R.ecx >>> 0)); // 58ef8e: push ecx
        R.push((R.edx >>> 0)); // 58ef8f: push edx
        pc = 0x58f0ab; continue; // 58ef90: jmp 0x58f0ab
      case 0x58ef95:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58ef95: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58ef9c: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58efa0: push eax
        R.push((R.ecx >>> 0)); // 58efa1: push ecx
        R.push(0x0); // 58efa2: push 0
        R.push(0x0); // 58efa4: push 0
        R.push(0x9c7540); // 58efa6: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58efab: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58efb0: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58efb3: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58efba: lea eax, [esp + 0x18]
        R.push(0x9c75e4); // 58efbe: push 0x9c75e4
        R.push(0x1bf); // 58efc3: push 0x1bf
        R.push((R.edx >>> 0)); // 58efc8: push edx
        R.push((R.eax >>> 0)); // 58efc9: push eax
        pc = 0x58f0ab; continue; // 58efca: jmp 0x58f0ab
      case 0x58efcf:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58efcf: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58efd6: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58efda: push ecx
        R.push((R.edx >>> 0)); // 58efdb: push edx
        R.push(0x0); // 58efdc: push 0
        R.push(0x0); // 58efde: push 0
        R.push(0x9c7540); // 58efe0: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58efe5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58efea: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58efed: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58eff4: lea ecx, [esp + 0x18]
        R.push(0x9c75ac); // 58eff8: push 0x9c75ac
        R.push(0x1cb); // 58effd: push 0x1cb
        R.push((R.eax >>> 0)); // 58f002: push eax
        pc = 0x58f0aa; continue; // 58f003: jmp 0x58f0aa
      case 0x58f008:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58f008: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58f00f: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 58f013: push edx
        R.push((R.eax >>> 0)); // 58f014: push eax
        R.push(0x0); // 58f015: push 0
        R.push(0x0); // 58f017: push 0
        R.push(0x9c7540); // 58f019: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f01e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f023: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58f026: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58f02d: lea edx, [esp + 0x18]
        R.push(0x9c75e4); // 58f031: push 0x9c75e4
        R.push(0x1dc); // 58f036: push 0x1dc
        R.push((R.ecx >>> 0)); // 58f03b: push ecx
        R.push((R.edx >>> 0)); // 58f03c: push edx
        pc = 0x58f0ab; continue; // 58f03d: jmp 0x58f0ab
      case 0x58f03f:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58f03f: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58f046: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 58f04a: push eax
        R.push((R.ecx >>> 0)); // 58f04b: push ecx
        R.push(0x0); // 58f04c: push 0
        R.push(0x0); // 58f04e: push 0
        R.push(0x9c7540); // 58f050: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f055: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f05a: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 58f05d: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 58f064: lea eax, [esp + 0x18]
        R.push(0x9c75ac); // 58f068: push 0x9c75ac
        R.push(0x1e3); // 58f06d: push 0x1e3
        R.push((R.edx >>> 0)); // 58f072: push edx
        R.push((R.eax >>> 0)); // 58f073: push eax
        pc = 0x58f0ab; continue; // 58f074: jmp 0x58f0ab
      case 0x58f076:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 58f076: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 58f07d: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 58f081: push ecx
        R.push((R.edx >>> 0)); // 58f082: push edx
        R.push(0x0); // 58f083: push 0
        R.push(0x0); // 58f085: push 0
        R.push(0x9c7540); // 58f087: push 0x9c7540
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58f08c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58f091: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 58f094: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 58f09b: lea ecx, [esp + 0x18]
        R.push(0x9c756c); // 58f09f: push 0x9c756c
        R.push(0x1ed); // 58f0a4: push 0x1ed
        R.push((R.eax >>> 0)); // 58f0a9: push eax
        pc = 0x58f0aa; continue;
      case 0x58f0aa:
        R.push((R.ecx >>> 0)); // 58f0aa: push ecx
        pc = 0x58f0ab; continue;
      case 0x58f0ab:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58f0ab: call 0x90d130
        R.push((R.eax >>> 0)); // 58f0b0: push eax
        R.push(0x9a8120); // 58f0b1: push 0x9a8120
        R.push(0xae24d0); // 58f0b6: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 58f0bb: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f0c0: add esp, 0x1c
        R.push(0x9c7774); // 58f0c3: push 0x9c7774
        R.push(0xae28bc); // 58f0c8: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 58f0cd: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 58f0d2: add esp, 8
        R.push(0xae24d0); // 58f0d5: push 0xae24d0
        R.push(0x9c7680); // 58f0da: push 0x9c7680
        pc = 0x58f0df; continue;
      case 0x58f0df:
        R.push(0xae26c4); // 58f0df: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 58f0e4: call 0x66f4e0
        R.push(0x0); // 58f0e9: push 0
        R.push(0xae26c4); // 58f0eb: push 0xae26c4
        R.push(0xae28bc); // 58f0f0: push 0xae28bc
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 58f0f5: call 0x5e8290
        R.push((R.esi >>> 0)); // 58f0fa: push esi
        R.call(0x945a09, { n: 7, thisEcx: false, calleeClean: false }); // 58f0fb: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 58f100: add esp, 0x1c
        R.edi = (R.pop()) | 0; // 58f103: pop edi
        R.esi = (R.pop()) | 0; // 58f104: pop esi
        R.ebp = (R.pop()) | 0; // 58f105: pop ebp
        R.ebx = (R.pop()) | 0; // 58f106: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 58f107: add esp, 0x208
        return R.ret(3); // 58f10d: ret 0xc
      default: throw new Error(`f_58e9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
