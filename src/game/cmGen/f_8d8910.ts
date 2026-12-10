// 0x8d8910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d8910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d8910;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d8910:
        R.eax = (0) | 0; // 8d8910: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 8d8916: push -1
        R.push(0x96440b); // 8d8918: push 0x96440b
        R.push((R.eax >>> 0)); // 8d891d: push eax
        /* fs */ // 8d891e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xec, 32)) | 0; // 8d8925: sub esp, 0xec
        R.push((R.ebx >>> 0)); // 8d892b: push ebx
        R.push((R.ebp >>> 0)); // 8d892c: push ebp
        R.push((R.esi >>> 0)); // 8d892d: push esi
        R.push((R.edi >>> 0)); // 8d892e: push edi
        R.edi = (R.m.u32(((R.esp + 0x10c) | 0) >>> 0)) | 0; // 8d892f: mov edi, dword ptr [esp + 0x10c]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8d8936: mov ebx, ecx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 8d8938: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d893b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d893e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d8941: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d8947: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d894a: mov eax, dword ptr [0xae23bc]
        R.esi = (((R.eax + R.edx * 2) | 0)) | 0; // 8d894f: lea esi, [eax + edx*2]
        R.push((R.esi >>> 0)); // 8d8952: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8d8953: call 0x4cf5a0
        R.ebp = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d8958: mov ebp, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8d895e: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d8963: test eax, eax
        if (R.zf) { pc = 0x8d8988; continue; } // 8d8965: je 0x8d8988
        pc = 0x8d8967; continue;
      case 0x8d8967:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d8967: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8d896a: and cl, 0x3f
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 8d896d: cmp cl, 5
        if (R.zf) { pc = 0x8d8988; continue; } // 8d8970: je 0x8d8988
        pc = 0x8d8972; continue;
      case 0x8d8972:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d8972: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d8975: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d8978: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d897b: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 8d897d: add eax, ebp
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 8d897f: lea ecx, [eax + edx*4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 8d8982: mov dword ptr [esp + 0x10], ecx
        pc = 0x8d8990; continue; // 8d8986: jmp 0x8d8990
      case 0x8d8988:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 8d8988: mov dword ptr [esp + 0x10], 0
        pc = 0x8d8990; continue;
      case 0x8d8990:
        R.eax = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 8d8990: mov eax, dword ptr [edi + 8]
        R.push(0x2); // 8d8993: push 2
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 8d8995: add ebp, eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 8d8997: mov ecx, ebx
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d8999: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8d899c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d899f: add edx, eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 8d89a1: lea eax, [esp + 0x18]
        R.push((R.eax >>> 0)); // 8d89a5: push eax
        R.push(0x3); // 8d89a6: push 3
        R.push((R.edi >>> 0)); // 8d89a8: push edi
        R.ebp = (((R.ebp + R.edx * 4) | 0)) | 0; // 8d89a9: lea ebp, [ebp + edx*4]
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d89ad: call 0x8d1130
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d89b2: mov bl, al
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d89b4: test bl, bl
        if (R.zf) { pc = 0x8d8acd; continue; } // 8d89b6: je 0x8d8acd
        pc = 0x8d89bc; continue;
      case 0x8d89bc:
        R.push(0x0); // 8d89bc: push 0
        R.push(0xfaf); // 8d89be: push 0xfaf
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d89c3: lea ecx, [esp + 0x24]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d89c7: call 0x77bbe0
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d89cc: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x104) | 0) >>> 0, 0x0); // 8d89d0: mov dword ptr [esp + 0x104], 0
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8d89db: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d89dd: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d89e1: push edx
        R.push(0x0); // 8d89e2: push 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d89e4: call 0x785790
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8d89e9: mov eax, dword ptr [ebp]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d89ec: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8d89f0: push eax
        R.push(0x1); // 8d89f1: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d89f3: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d89f8: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8d89fa: push ecx
        R.push(0x2); // 8d89fb: push 2
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d89fd: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a01: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d8a06: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a09: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d8a0d: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d8a10: push eax
        R.push(0x3); // 8d8a11: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a13: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d8a18: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d8a1b: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a1e: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d8a22: push edx
        R.push(0x4); // 8d8a23: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a25: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d8a2a: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d8a2d: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d8a30: push ecx
        R.push(0x5); // 8d8a31: push 5
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d8a33: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a37: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x110) | 0) >>> 0)) | 0; // 8d8a3c: mov esi, dword ptr [esp + 0x110]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a43: lea ecx, [esp + 0x1c]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d8a47: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 8d8a49: push edx
        R.push(0x6); // 8d8a4a: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a4c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d8a51: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d8a54: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d8a57: push ecx
        R.push(0x7); // 8d8a58: push 7
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d8a5a: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a5e: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d8a63: mov edx, dword ptr [esi + 8]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a66: lea ecx, [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d8a6a: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d8a6d: push eax
        R.push(0x8); // 8d8a6e: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a70: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d8a75: mov ecx, dword ptr [esi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d8a78: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a7b: lea ecx, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d8a7f: push edx
        R.push(0x9); // 8d8a80: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a82: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x114) | 0) >>> 0)) | 0; // 8d8a87: mov eax, dword ptr [esp + 0x114]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 8d8a8e: lea ecx, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 8d8a92: push eax
        R.push(0xa); // 8d8a93: push 0xa
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8a95: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x1b) | 0) >>> 0)) | 0; // 8d8a9a: mov ecx, dword ptr [edi + 0x1b]
        R.push((R.ecx >>> 0)); // 8d8a9d: push ecx
        R.push(0xb); // 8d8a9e: push 0xb
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 8d8aa0: lea ecx, [esp + 0x24]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d8aa4: call 0x785790
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8d8aa9: test bl, bl
        if (R.cLE) { pc = 0x8d8acd; continue; } // 8d8aab: jle 0x8d8acd
        pc = 0x8d8aad; continue;
      case 0x8d8aad:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 8d8aad: lea esi, [esp + 0x14]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d8ab1: movsx edi, bl
        pc = 0x8d8ab4; continue;
      case 0x8d8ab4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d8ab4: mov edx, dword ptr [esi]
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d8ab6: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 8d8abc: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 8d8ac0: push edx
        R.push((R.eax >>> 0)); // 8d8ac1: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d8ac2: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d8ac7: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d8aca: dec edi
        if (!R.zf) { pc = 0x8d8ab4; continue; } // 8d8acb: jne 0x8d8ab4
        pc = 0x8d8acd; continue;
      case 0x8d8acd:
        R.ecx = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 8d8acd: mov ecx, dword ptr [esp + 0xfc]
        R.edi = (R.pop()) | 0; // 8d8ad4: pop edi
        R.esi = (R.pop()) | 0; // 8d8ad5: pop esi
        R.ebp = (R.pop()) | 0; // 8d8ad6: pop ebp
        R.ebx = (R.pop()) | 0; // 8d8ad7: pop ebx
        /* fs */ // 8d8ad8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf8, 32)) | 0; // 8d8adf: add esp, 0xf8
        return R.ret(3); // 8d8ae5: ret 0xc
      default: throw new Error(`f_8d8910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
