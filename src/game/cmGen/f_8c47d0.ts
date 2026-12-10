// 0x8c47d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d020=0t, 68d040=7t, 68d1b0=0t, 84aeb0=2tc, 8c5cf0=3tc, 8c6220=3tc, 8cbf70=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c47d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c47d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c47d0:
        R.push(0xffffffff); // 8c47d0: push -1
        R.push(0x963c88); // 8c47d2: push 0x963c88
        R.eax = (0) | 0; // 8c47d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c47dd: push eax
        /* fs */ // 8c47de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 8c47e5: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 8c47e8: push ebx
        R.push((R.edi >>> 0)); // 8c47e9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c47ea: mov edi, ecx
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c47ec: lea ecx, [esp + 8]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c47f0: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c47f5: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.edi + 0x86e) | 0) >>> 0)) | 0; // 8c47f9: mov edx, dword ptr [edi + 0x86e]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8c47ff: mov dword ptr [esp + 0x20], 0
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4807: mov ecx, dword ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx * 8 + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4809: mov bl, byte ptr [edx + ecx*8 + 1]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8c480d: test bl, bl
        if (R.zf) { pc = 0x8c4922; continue; } // 8c480f: je 0x8c4922
        pc = 0x8c4815; continue;
      case 0x8c4815:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c4815: lea ecx, [esp + 8]
        R.push(0x0); // 8c4819: push 0
        R.push((R.ecx >>> 0)); // 8c481b: push ecx
        R.push((R.eax >>> 0)); // 8c481c: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 8c481d: mov ecx, edi
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 8c481f: call 0x8c5cf0
        R.edx = (R.m.u32(((R.esp + 0xa) | 0) >>> 0)) | 0; // 8c4824: mov edx, dword ptr [esp + 0xa]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c4828: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0x12) | 0) >>> 0, (R.edx >>> 0)); // 8c482c: mov dword ptr [esp + 0x12], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4830: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4835: test eax, eax
        if (R.zf) { pc = 0x8c4922; continue; } // 8c4837: je 0x8c4922
        pc = 0x8c483d; continue;
      case 0x8c483d:
        R.push((R.ebp >>> 0)); // 8c483d: push ebp
        R.push((R.esi >>> 0)); // 8c483e: push esi
        pc = 0x8c483f; continue;
      case 0x8c483f:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c483f: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c4841: mov ecx, dword ptr [edi]
        R.esi = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 8c4843: mov esi, dword ptr [ecx + eax*4]
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8c4846: cmp byte ptr [esi + 0x2c], 0x13
        if (!R.zf) { pc = 0x8c4854; continue; } // 8c484a: jne 0x8c4854
        pc = 0x8c484c; continue;
      case 0x8c484c:
        R.push((R.esi >>> 0)); // 8c484c: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c484d: mov ecx, edi
        R.call(0x8cbf70, { n: 1, thisEcx: true, calleeClean: true }); // 8c484f: call 0x8cbf70
        pc = 0x8c4854; continue;
      case 0x8c4854:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4854: mov eax, dword ptr [esi + 0xc]
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0xf); // 8c4857: mov byte ptr [esi + 0x2c], 0xf
        R.m.w8(((R.esi + 0x2e) | 0) >>> 0, 0x3); // 8c485b: mov byte ptr [esi + 0x2e], 3
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c485f: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4865: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4868: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c486b: lea eax, [eax + eax*4]
        R.ebp = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c486e: lea ebp, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4871: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 8c4877: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c4878: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c487d: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c4883: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4888: test eax, eax
        if (R.zf) { pc = 0x8c489e; continue; } // 8c488a: je 0x8c489e
        pc = 0x8c488c; continue;
      case 0x8c488c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c488c: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c488f: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4892: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4895: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c4897: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c4899: lea ebx, [eax + edx*4]
        pc = 0x8c48a0; continue; // 8c489c: jmp 0x8c48a0
      case 0x8c489e:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c489e: xor ebx, ebx
        pc = 0x8c48a0; continue;
      case 0x8c48a0:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c48a0: mov eax, dword ptr [esi + 8]
        R.push((R.ebp >>> 0)); // 8c48a3: push ebp
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c48a4: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c48a6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c48a9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c48ac: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c48ae: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c48b1: mov ecx, dword ptr [edi + 0x856]
        R.push((R.eax >>> 0)); // 8c48b7: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c48b8: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c48bd: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c48c0: test eax, eax
        if (R.zf) { pc = 0x8c4903; continue; } // 8c48c2: je 0x8c4903
        pc = 0x8c48c4; continue;
      case 0x8c48c4:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c48c4: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c48c7: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c48ca: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c48cd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c48d2: test eax, eax
        if (R.zf) { pc = 0x8c4903; continue; } // 8c48d4: je 0x8c4903
        pc = 0x8c48d6; continue;
      case 0x8c48d6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c48d6: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c48d8: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c48de: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c48e1: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c48e4: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c48e7: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c48ea: mov ecx, dword ptr [edi + 0x856]
        R.push((R.edx >>> 0)); // 8c48f0: push edx
        R.push((R.ebx >>> 0)); // 8c48f1: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c48f2: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c48f7: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c48fa: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c48ff: test eax, eax
        if (!R.zf) { pc = 0x8c48d6; continue; } // 8c4901: jne 0x8c48d6
        pc = 0x8c4903; continue;
      case 0x8c4903:
        R.push(0x0); // 8c4903: push 0
        R.push(0xa); // 8c4905: push 0xa
        R.push((R.esi >>> 0)); // 8c4907: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 8c4908: mov ecx, edi
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c490a: call 0x8c6220
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c490f: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4913: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4918: test eax, eax
        if (!R.zf) { pc = 0x8c483f; continue; } // 8c491a: jne 0x8c483f
        pc = 0x8c4920; continue;
      case 0x8c4920:
        R.esi = (R.pop()) | 0; // 8c4920: pop esi
        R.ebp = (R.pop()) | 0; // 8c4921: pop ebp
        pc = 0x8c4922; continue;
      case 0x8c4922:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8c4922: lea ecx, [esp + 8]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 8c4926: mov dword ptr [esp + 0x20], 0xffffffff
        R.call(0x68d040, { n: 7, thisEcx: true, calleeClean: false }); // 8c492e: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c4933: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 8c4937: pop edi
        R.ebx = (R.pop()) | 0; // 8c4938: pop ebx
        /* fs */ // 8c4939: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 8c4940: add esp, 0x1c
        return R.ret(1); // 8c4943: ret 4
      default: throw new Error(`f_8c47d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
