// 0x5e3dd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3dd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3dd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3dd0:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3dd0: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x84, 32)) | 0; // 5e3dd5: sub esp, 0x84
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3ddb: test eax, eax
        R.push((R.ebx >>> 0)); // 5e3ddd: push ebx
        R.push((R.esi >>> 0)); // 5e3dde: push esi
        R.push((R.edi >>> 0)); // 5e3ddf: push edi
        if (R.zf) { pc = 0x5e3dee; continue; } // 5e3de0: je 0x5e3dee
        pc = 0x5e3de2; continue;
      case 0x5e3de2:
        R.edi = (R.pop()) | 0; // 5e3de2: pop edi
        R.esi = (R.pop()) | 0; // 5e3de3: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3de4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e3de6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3de7: add esp, 0x84
        return R.ret(0); // 5e3ded: ret 
      case 0x5e3dee:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3dee: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3df3: test eax, eax
        if (!R.zf) { pc = 0x5e3e03; continue; } // 5e3df5: jne 0x5e3e03
        pc = 0x5e3df7; continue;
      case 0x5e3df7:
        R.edi = (R.pop()) | 0; // 5e3df7: pop edi
        R.esi = (R.pop()) | 0; // 5e3df8: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3df9: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e3dfb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3dfc: add esp, 0x84
        return R.ret(0); // 5e3e02: ret 
      case 0x5e3e03:
        R.ecx = (R.m.u32(((R.esp + 0xa0) | 0) >>> 0)) | 0; // 5e3e03: mov ecx, dword ptr [esp + 0xa0]
        R.edx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3e0a: mov edx, dword ptr [esp + 0x9c]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5e3e11: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 5e3e15: push eax
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3e16: mov eax, dword ptr [esp + 0x9c]
        R.push((R.ecx >>> 0)); // 5e3e1d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3e1e: mov ecx, dword ptr [esp + 0x9c]
        R.push((R.edx >>> 0)); // 5e3e25: push edx
        R.push((R.eax >>> 0)); // 5e3e26: push eax
        R.push((R.ecx >>> 0)); // 5e3e27: push ecx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e3e28: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e3e2d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3e30: test eax, eax
        if (!R.zf) { pc = 0x5e3e3e; continue; } // 5e3e32: jne 0x5e3e3e
        pc = 0x5e3e34; continue;
      case 0x5e3e34:
        R.edi = (R.pop()) | 0; // 5e3e34: pop edi
        R.esi = (R.pop()) | 0; // 5e3e35: pop esi
        R.ebx = (R.pop()) | 0; // 5e3e36: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3e37: add esp, 0x84
        return R.ret(0); // 5e3e3d: ret 
      case 0x5e3e3e:
        R.esi = (R.m.u32(((R.esp + 0xa4) | 0) >>> 0)) | 0; // 5e3e3e: mov esi, dword ptr [esp + 0xa4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5e3e45: test esi, esi
        if (R.zf) { pc = 0x5e3ecf; continue; } // 5e3e47: je 0x5e3ecf
        pc = 0x5e3e4d; continue;
      case 0x5e3e4d:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3e4d: mov edx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3e51: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e3e55: mov eax, dword ptr [esi]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3e57: sub edx, edi
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5e3e59: inc edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e3e5a: cmp eax, edx
        if (!R.zf) { pc = 0x5e3ecf; continue; } // 5e3e5c: jne 0x5e3ecf
        pc = 0x5e3e5e; continue;
      case 0x5e3e5e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3e5e: mov eax, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3e62: mov edi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5e3e66: mov ecx, dword ptr [esi + 4]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3e69: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e3e6b: inc eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5e3e6c: cmp ecx, eax
        if (!R.zf) { pc = 0x5e3ecf; continue; } // 5e3e6e: jne 0x5e3ecf
        pc = 0x5e3e70; continue;
      case 0x5e3e70:
        R.ebx = ((R.esi >>> 0)) | 0; // 5e3e70: mov ebx, esi
        pc = 0x5e3e72; continue;
      case 0x5e3e72:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3e72: mov eax, dword ptr [0xaebde4]
        R.push(0x0); // 5e3e77: push 0
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5e3e79: lea edx, [esp + 0x28]
        R.push(0x11); // 5e3e7d: push 0x11
        R.push((R.edx >>> 0)); // 5e3e7f: push edx
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5e3e80: lea edx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x6c); // 5e3e84: mov dword ptr [esp + 0x30], 0x6c
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3e8c: mov ecx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 5e3e8e: push edx
        R.push((R.eax >>> 0)); // 5e3e8f: push eax
        R.callInd(R.m.u32(((R.ecx + 0x64) | 0) >>> 0)); // 5e3e90: call dword ptr [ecx + 0x64]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3e93: test eax, eax
        if (R.zf) { pc = 0x5e3f3d; continue; } // 5e3e95: je 0x5e3f3d
        pc = 0x5e3e9b; continue;
      case 0x5e3e9b:
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 5e3e9b: cmp ebx, esi
        if (R.zf) { pc = 0x5e3ec3; continue; } // 5e3e9d: je 0x5e3ec3
        pc = 0x5e3e9f; continue;
      case 0x5e3e9f:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e3e9f: test ebx, ebx
        if (R.zf) { pc = 0x5e3ec3; continue; } // 5e3ea1: je 0x5e3ec3
        pc = 0x5e3ea3; continue;
      case 0x5e3ea3:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e3ea3: mov eax, dword ptr [ebx + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3ea6: test eax, eax
        if (R.zf) { pc = 0x5e3eba; continue; } // 5e3ea8: je 0x5e3eba
        pc = 0x5e3eaa; continue;
      case 0x5e3eaa:
        R.push((R.eax >>> 0)); // 5e3eaa: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e3eab: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e3eb0: add esp, 4
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, 0x0); // 5e3eb3: mov dword ptr [ebx + 0xc], 0
        pc = 0x5e3eba; continue;
      case 0x5e3eba:
        R.push((R.ebx >>> 0)); // 5e3eba: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e3ebb: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e3ec0: add esp, 4
        pc = 0x5e3ec3; continue;
      case 0x5e3ec3:
        R.edi = (R.pop()) | 0; // 5e3ec3: pop edi
        R.esi = (R.pop()) | 0; // 5e3ec4: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3ec5: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5e3ec7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3ec8: add esp, 0x84
        return R.ret(0); // 5e3ece: ret 
      case 0x5e3ecf:
        R.push(0x30); // 5e3ecf: push 0x30
        R.push(0x1); // 5e3ed1: push 1
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5e3ed3: call 0x945501
        R.ebx = ((R.eax >>> 0)) | 0; // 5e3ed8: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e3eda: add esp, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5e3edd: test ebx, ebx
        if (!R.zf) { pc = 0x5e3eeb; continue; } // 5e3edf: jne 0x5e3eeb
        pc = 0x5e3ee1; continue;
      case 0x5e3ee1:
        R.edi = (R.pop()) | 0; // 5e3ee1: pop edi
        R.esi = (R.pop()) | 0; // 5e3ee2: pop esi
        R.ebx = (R.pop()) | 0; // 5e3ee3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3ee4: add esp, 0x84
        return R.ret(0); // 5e3eea: ret 
      case 0x5e3eeb:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3eeb: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3eef: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5e3ef3: sub ecx, eax
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5e3ef5: inc ecx
        R.m.w32(((R.ebx) | 0) >>> 0, (R.ecx >>> 0)); // 5e3ef6: mov dword ptr [ebx], ecx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3ef8: mov edx, dword ptr [esp + 0x1c]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3efc: mov edi, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e3f00: mov eax, dword ptr [ebx]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5e3f02: sub edx, edi
        R.ecx = (((R.edx + 0x1) | 0)) | 0; // 5e3f04: lea ecx, [edx + 1]
        { const p = BigInt((((R.ecx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 5e3f07: imul eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5e3f0a: shl eax, 1
        R.push((R.eax >>> 0)); // 5e3f0c: push eax
        R.push(0x1); // 5e3f0d: push 1
        R.m.w32(((R.ebx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 5e3f0f: mov dword ptr [ebx + 4], ecx
        R.m.w32(((R.ebx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5e3f12: mov dword ptr [ebx + 8], eax
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5e3f15: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5e3f1a: add esp, 8
        R.m.w32(((R.ebx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e3f1d: mov dword ptr [ebx + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3f20: test eax, eax
        if (!R.zf) { pc = 0x5e3e72; continue; } // 5e3f22: jne 0x5e3e72
        pc = 0x5e3f28; continue;
      case 0x5e3f28:
        R.push((R.ebx >>> 0)); // 5e3f28: push ebx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e3f29: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e3f2e: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5e3f31: xor eax, eax
        R.edi = (R.pop()) | 0; // 5e3f33: pop edi
        R.esi = (R.pop()) | 0; // 5e3f34: pop esi
        R.ebx = (R.pop()) | 0; // 5e3f35: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3f36: add esp, 0x84
        return R.ret(0); // 5e3f3c: ret 
      case 0x5e3f3d:
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 5e3f3d: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3f40: mov ecx, dword ptr [esp + 0x1c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 5e3f44: mov dword ptr [esp + 0xc], eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5e3f48: mov eax, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 5e3f4c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5e3f4d: mov ebp, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5e3f51: cmp eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e3f53: mov dword ptr [esp + 0x24], eax
        if (!R.cLE) { pc = 0x5e3f9d; continue; } // 5e3f57: jg 0x5e3f9d
        pc = 0x5e3f59; continue;
      case 0x5e3f59:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e3f59: mov ecx, dword ptr [ebx]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e3f5b: shl ecx, 1
        pc = 0x5e3f5d; continue;
      case 0x5e3f5d:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3f5d: mov edi, dword ptr [esp + 0x10]
        R.edx = ((R.ecx >>> 0)) | 0; // 5e3f61: mov edx, ecx
        R.esi = ((R.ebp >>> 0)) | 0; // 5e3f63: mov esi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5e3f65: shr ecx, 2
        R.str('rep movsd'); // 5e3f68: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5e3f6a: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5e3f6c: and ecx, 3
        R.str('rep movsb'); // 5e3f6f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5e3f71: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5e3f75: mov ecx, dword ptr [ebx]
        R.edx = R.eax < 0 ? -1 : 0; // 5e3f77: cdq 
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5e3f78: mov edi, dword ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5e3f7c: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5e3f7e: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5e3f82: sar eax, 1
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5e3f84: shl ecx, 1
        R.ebp = (((R.ebp + R.eax * 2) | 0)) | 0; // 5e3f86: lea ebp, [ebp + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5e3f8a: mov eax, dword ptr [esp + 0x24]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5e3f8e: add edi, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5e3f90: inc eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5e3f91: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5e3f93: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5e3f97: mov dword ptr [esp + 0x24], eax
        if (R.cLE) { pc = 0x5e3f5d; continue; } // 5e3f9b: jle 0x5e3f5d
        pc = 0x5e3f9d; continue;
      case 0x5e3f9d:
        R.edi = (((R.ebx + 0x10) | 0)) | 0; // 5e3f9d: lea edi, [ebx + 0x10]
        R.ecx = (0x8) | 0; // 5e3fa0: mov ecx, 8
        R.esi = (0xae3158) | 0; // 5e3fa5: mov esi, 0xae3158
        R.push(0x0); // 5e3faa: push 0
        R.str('rep movsd'); // 5e3fac: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3fae: mov eax, dword ptr [0xaebde4]
        R.push((R.eax >>> 0)); // 5e3fb3: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3fb4: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x80) | 0) >>> 0)); // 5e3fb6: call dword ptr [ecx + 0x80]
        R.ebp = (R.pop()) | 0; // 5e3fbc: pop ebp
        R.edi = (R.pop()) | 0; // 5e3fbd: pop edi
        R.eax = ((R.ebx >>> 0)) | 0; // 5e3fbe: mov eax, ebx
        R.esi = (R.pop()) | 0; // 5e3fc0: pop esi
        R.ebx = (R.pop()) | 0; // 5e3fc1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x84, 32)) | 0; // 5e3fc2: add esp, 0x84
        return R.ret(0); // 5e3fc8: ret 
      default: throw new Error(`f_5e3dd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
