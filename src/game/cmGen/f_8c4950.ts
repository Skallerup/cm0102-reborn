// 0x8c4950 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cca70=2tc, 4ccb30=2tc, 4cf5a0=1tc, 53b900=1, 541f90=3, 68d020=0t, 68d040=60t, 68d080=0t, 68d0d0=2tc, 68d1b0=0t, 84aeb0=2tc, 8c5cf0=3tc, 8c6220=3tc, 8c6db0=1c, 8de790=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c4950(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c4950;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c4950:
        R.push(0xffffffff); // 8c4950: push -1
        R.push(0x963cab); // 8c4952: push 0x963cab
        R.eax = (0) | 0; // 8c4957: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c495d: push eax
        /* fs */ // 8c495e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe4, 32)) | 0; // 8c4965: sub esp, 0xe4
        R.push((R.ebx >>> 0)); // 8c496b: push ebx
        R.push((R.ebp >>> 0)); // 8c496c: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 8c496d: mov ebp, ecx
        R.push((R.edi >>> 0)); // 8c496f: push edi
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c4970: lea ecx, [esp + 0xc]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 8c4974: call 0x68d020
        R.ebx = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 8c4979: mov ebx, dword ptr [esp + 0x100]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c4980: xor edi, edi
        R.push((R.ebx >>> 0)); // 8c4982: push ebx
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, (R.edi >>> 0)); // 8c4983: mov dword ptr [esp + 0xfc], edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8c498a: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c498f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4992: test eax, eax
        if (R.zf) { pc = 0x8c49af; continue; } // 8c4994: je 0x8c49af
        pc = 0x8c4996; continue;
      case 0x8c4996:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c4996: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0xffffffff); // 8c499a: mov dword ptr [esp + 0xf8], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 8c49a5: call 0x68d040
        pc = 0x8c4df6; continue; // 8c49aa: jmp 0x8c4df6
      case 0x8c49af:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c49af: mov eax, dword ptr [ebp + 4]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c49b2: xor edx, edx
        R.push((R.esi >>> 0)); // 8c49b4: push esi
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8c49b5: mov esi, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c49b7: test eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8c49b9: mov dword ptr [esp + 0x24], edx
        if (R.cLE) { pc = 0x8c4bc7; continue; } // 8c49bd: jle 0x8c4bc7
        pc = 0x8c49c3; continue;
      case 0x8c49c3:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8c49c3: mov bl, 3
        pc = 0x8c49c5; continue;
      case 0x8c49c5:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c49c5: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 8c49c8: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c49cb: test ecx, ecx
        if (R.zf) { pc = 0x8c4a15; continue; } // 8c49cd: je 0x8c4a15
        pc = 0x8c49cf; continue;
      case 0x8c49cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c49cf: mov al, byte ptr [ecx + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8c49d2: cmp al, 2
        if (R.zf) { pc = 0x8c49ea; continue; } // 8c49d4: je 0x8c49ea
        pc = 0x8c49d6; continue;
      case 0x8c49d6:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 8c49d6: cmp al, bl
        if (R.zf) { pc = 0x8c49ea; continue; } // 8c49d8: je 0x8c49ea
        pc = 0x8c49da; continue;
      case 0x8c49da:
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 8c49da: cmp al, 0x14
        if (R.zf) { pc = 0x8c49ea; continue; } // 8c49dc: je 0x8c49ea
        pc = 0x8c49de; continue;
      case 0x8c49de:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c49de: cmp al, 0xf
        if (R.zf) { pc = 0x8c49ee; continue; } // 8c49e0: je 0x8c49ee
        pc = 0x8c49e2; continue;
      case 0x8c49e2:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 8c49e2: cmp al, 0x10
        if (R.zf) { pc = 0x8c49ea; continue; } // 8c49e4: je 0x8c49ea
        pc = 0x8c49e6; continue;
      case 0x8c49e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8c49e6: cmp al, 4
        if (!R.zf) { pc = 0x8c49f3; continue; } // 8c49e8: jne 0x8c49f3
        pc = 0x8c49ea; continue;
      case 0x8c49ea:
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 8c49ea: cmp al, 0xf
        if (!R.zf) { pc = 0x8c4a15; continue; } // 8c49ec: jne 0x8c4a15
        pc = 0x8c49ee; continue;
      case 0x8c49ee:
        R.sub(R.m.u8(((R.ecx + 0x2e) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 8c49ee: cmp byte ptr [ecx + 0x2e], bl
        if (!R.cf) { pc = 0x8c4a15; continue; } // 8c49f1: jae 0x8c4a15
        pc = 0x8c49f3; continue;
      case 0x8c49f3:
        R.sub(R.m.u32(((R.ecx + 0x8) | 0) >>> 0), (R.esi >>> 0), 32); // 8c49f3: cmp dword ptr [ecx + 8], esi
        if (!R.zf) { pc = 0x8c4a15; continue; } // 8c49f6: jne 0x8c4a15
        pc = 0x8c49f8; continue;
      case 0x8c49f8:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c49f8: lea ecx, [esp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c49fc: test ecx, ecx
        if (R.zf) { pc = 0x8c4a14; continue; } // 8c49fe: je 0x8c4a14
        pc = 0x8c4a00; continue;
      case 0x8c4a00:
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 8c4a00: lea edx, [esp + 0x24]
        R.push(0x4); // 8c4a04: push 4
        R.push((R.edx >>> 0)); // 8c4a06: push edx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 8c4a07: lea ecx, [esp + 0x18]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4a0b: call 0x68d0d0
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8c4a10: mov edx, dword ptr [esp + 0x24]
        pc = 0x8c4a14; continue;
      case 0x8c4a14:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8c4a14: inc edi
        pc = 0x8c4a15; continue;
      case 0x8c4a15:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8c4a15: mov eax, dword ptr [ebp + 4]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 8c4a18: inc edx
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8c4a19: cmp edx, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8c4a1b: mov dword ptr [esp + 0x24], edx
        if (R.cL) { pc = 0x8c49c5; continue; } // 8c4a1f: jl 0x8c49c5
        pc = 0x8c4a21; continue;
      case 0x8c4a21:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4a21: test edi, edi
        if (R.zf) { pc = 0x8c4bc0; continue; } // 8c4a23: je 0x8c4bc0
        pc = 0x8c4a29; continue;
      case 0x8c4a29:
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 8c4a29: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4a2d: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 8c4a31: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4a35: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4a3a: test eax, eax
        if (R.zf) { pc = 0x8c4bc0; continue; } // 8c4a3c: je 0x8c4bc0
        pc = 0x8c4a42; continue;
      case 0x8c4a42:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4a42: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c4a44: mov edx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8c4a47: mov esi, dword ptr [edx + ecx*4]
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8c4a4a: cmp byte ptr [esi + 0x2c], 0x13
        if (R.zf) { pc = 0x8c4baf; continue; } // 8c4a4e: je 0x8c4baf
        pc = 0x8c4a54; continue;
      case 0x8c4a54:
        R.push((R.esi >>> 0)); // 8c4a54: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4a55: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8c4a57: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c4a5b: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4a60: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4a63: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4a66: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4a69: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4a6f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4a72: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4a77: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c4a7a: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c4a7b: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4a80: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c4a86: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4a8b: test eax, eax
        if (R.zf) { pc = 0x8c4aa1; continue; } // 8c4a8d: je 0x8c4aa1
        pc = 0x8c4a8f; continue;
      case 0x8c4a8f:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c4a8f: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4a92: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4a95: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4a98: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c4a9a: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c4a9c: lea ebx, [eax + edx*4]
        pc = 0x8c4aa3; continue; // 8c4a9f: jmp 0x8c4aa3
      case 0x8c4aa1:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c4aa1: xor ebx, ebx
        pc = 0x8c4aa3; continue;
      case 0x8c4aa3:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4aa3: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c4aa6: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4aa7: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4aa9: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4aac: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4aaf: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4ab1: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c4ab4: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c4aba: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4abb: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4ac0: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4ac3: test eax, eax
        if (R.zf) { pc = 0x8c4b06; continue; } // 8c4ac5: je 0x8c4b06
        pc = 0x8c4ac7; continue;
      case 0x8c4ac7:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4ac7: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c4aca: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4acd: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4ad0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4ad5: test eax, eax
        if (R.zf) { pc = 0x8c4b06; continue; } // 8c4ad7: je 0x8c4b06
        pc = 0x8c4ad9; continue;
      case 0x8c4ad9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4ad9: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4adb: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ae1: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4ae4: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ae7: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c4aea: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c4aed: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c4af3: push edx
        R.push((R.ebx >>> 0)); // 8c4af4: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4af5: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4afa: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4afd: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4b02: test eax, eax
        if (!R.zf) { pc = 0x8c4ad9; continue; } // 8c4b04: jne 0x8c4ad9
        pc = 0x8c4b06; continue;
      case 0x8c4b06:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4b06: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4b09: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4b0f: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4b11: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c4b14: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4b17: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c4b19: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c4b1c: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4b1d: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4b20: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4b23: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4b26: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4b29: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4b2e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4b31: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4b32: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c4b38: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4b3d: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8c4b40: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4b44: test eax, eax
        if (R.zf) { pc = 0x8c4b91; continue; } // 8c4b46: je 0x8c4b91
        pc = 0x8c4b48; continue;
      case 0x8c4b48:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4b48: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c4b4b: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4b4e: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4b51: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4b56: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4b58: test edi, edi
        if (R.zf) { pc = 0x8c4b91; continue; } // 8c4b5a: je 0x8c4b91
        pc = 0x8c4b5c; continue;
      case 0x8c4b5c:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c4b5c: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8c4b5f: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c4b60: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4b62: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4b65: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4b68: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4b6b: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4b70: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4b73: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4b74: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8c4b7a: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 8c4b7f: mov byte ptr [edi + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4b83: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4b86: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4b8b: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4b8d: test edi, edi
        if (!R.zf) { pc = 0x8c4b5c; continue; } // 8c4b8f: jne 0x8c4b5c
        pc = 0x8c4b91; continue;
      case 0x8c4b91:
        R.push(0x0); // 8c4b91: push 0
        R.push(0xa); // 8c4b93: push 0xa
        R.push((R.esi >>> 0)); // 8c4b95: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4b96: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c4b98: call 0x8c6220
        R.edx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8c4b9d: mov edx, dword ptr [esp + 0x104]
        R.push(0xb); // 8c4ba4: push 0xb
        R.push((R.edx >>> 0)); // 8c4ba6: push edx
        R.push((R.esi >>> 0)); // 8c4ba7: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4ba8: mov ecx, ebp
        R.call(0x8de790, { n: 3, thisEcx: true, calleeClean: true }); // 8c4baa: call 0x8de790
        pc = 0x8c4baf; continue;
      case 0x8c4baf:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4baf: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4bb3: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4bb8: test eax, eax
        if (!R.zf) { pc = 0x8c4a42; continue; } // 8c4bba: jne 0x8c4a42
        pc = 0x8c4bc0; continue;
      case 0x8c4bc0:
        R.ebx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8c4bc0: mov ebx, dword ptr [esp + 0x104]
        pc = 0x8c4bc7; continue;
      case 0x8c4bc7:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4bc7: lea ecx, [esp + 0x10]
        R.call(0x68d080, { n: 0, thisEcx: true, calleeClean: false }); // 8c4bcb: call 0x68d080
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 8c4bd0: lea eax, [esp + 0x2c]
        R.push(0x0); // 8c4bd4: push 0
        R.push((R.eax >>> 0)); // 8c4bd6: push eax
        R.push((R.ebx >>> 0)); // 8c4bd7: push ebx
        R.call(0x541f90, { n: 3, thisEcx: false, calleeClean: false }); // 8c4bd8: call 0x541f90
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 8c4bdd: lea ecx, [esp + 0x38]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8c4be1: add esp, 0xc
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8c4be4: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x32); // 8c4be8: mov dword ptr [esp + 0x28], 0x32
        pc = 0x8c4bf0; continue;
      case 0x8c4bf0:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c4bf0: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c4bf4: mov eax, dword ptr [edx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4bf6: test eax, eax
        if (R.zf) { pc = 0x8c4dc7; continue; } // 8c4bf8: je 0x8c4dc7
        pc = 0x8c4bfe; continue;
      case 0x8c4bfe:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4bfe: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c4c00: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8c4c06: cmp ecx, edx
        if (!R.cL) { pc = 0x8c4dc7; continue; } // 8c4c08: jge 0x8c4dc7
        pc = 0x8c4c0e; continue;
      case 0x8c4c0e:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 8c4c0e: lea edx, [esp + 0x10]
        R.push(0x0); // 8c4c12: push 0
        R.push((R.edx >>> 0)); // 8c4c14: push edx
        R.push((R.eax >>> 0)); // 8c4c15: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4c16: mov ecx, ebp
        R.call(0x8c5cf0, { n: 3, thisEcx: true, calleeClean: true }); // 8c4c18: call 0x8c5cf0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4c1d: test eax, eax
        if (R.zf) { pc = 0x8c4dc7; continue; } // 8c4c1f: je 0x8c4dc7
        pc = 0x8c4c25; continue;
      case 0x8c4c25:
        R.eax = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 8c4c25: mov eax, dword ptr [esp + 0x12]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4c29: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0x1a) | 0) >>> 0, (R.eax >>> 0)); // 8c4c2d: mov dword ptr [esp + 0x1a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4c31: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4c36: test eax, eax
        if (R.zf) { pc = 0x8c4dc7; continue; } // 8c4c38: je 0x8c4dc7
        pc = 0x8c4c3e; continue;
      case 0x8c4c3e:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4c3e: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 8c4c40: mov edx, dword ptr [ebp]
        R.esi = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 8c4c43: mov esi, dword ptr [edx + ecx*4]
        R.sub(R.m.u8(((R.esi + 0x2c) | 0) >>> 0), 0x13, 8); // 8c4c46: cmp byte ptr [esi + 0x2c], 0x13
        if (R.zf) { pc = 0x8c4db6; continue; } // 8c4c4a: je 0x8c4db6
        pc = 0x8c4c50; continue;
      case 0x8c4c50:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c4c50: mov al, byte ptr [esi + 0x2f]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8c4c53: test al, al
        if (!R.zf) { pc = 0x8c4db6; continue; } // 8c4c55: jne 0x8c4db6
        pc = 0x8c4c5b; continue;
      case 0x8c4c5b:
        R.push((R.esi >>> 0)); // 8c4c5b: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4c5c: mov ecx, ebp
        R.m.w8(((R.esi + 0x2c) | 0) >>> 0, 0x10); // 8c4c5e: mov byte ptr [esi + 0x2c], 0x10
        R.call(0x8c6db0, { n: 1, thisEcx: false, calleeClean: true }); // 8c4c62: call 0x8c6db0
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4c67: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4c6a: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4c6d: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4c70: mov ecx, dword ptr [0xae1050]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4c76: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4c79: mov eax, dword ptr [0xae23bc]
        R.edi = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4c7e: lea edi, [eax + edx*2]
        R.push((R.edi >>> 0)); // 8c4c81: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c4c82: call 0x4cf5a0
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4c87: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c4c8d: mov dword ptr [0xae1080], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4c92: test eax, eax
        if (R.zf) { pc = 0x8c4ca8; continue; } // 8c4c94: je 0x8c4ca8
        pc = 0x8c4c96; continue;
      case 0x8c4c96:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c4c96: mov eax, dword ptr [eax + 4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4c99: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4c9c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4c9f: add edx, eax
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c4ca1: add eax, ecx
        R.ebx = (((R.eax + R.edx * 4) | 0)) | 0; // 8c4ca3: lea ebx, [eax + edx*4]
        pc = 0x8c4caa; continue; // 8c4ca6: jmp 0x8c4caa
      case 0x8c4ca8:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8c4ca8: xor ebx, ebx
        pc = 0x8c4caa; continue;
      case 0x8c4caa:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4caa: mov eax, dword ptr [esi + 8]
        R.push((R.edi >>> 0)); // 8c4cad: push edi
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4cae: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4cb0: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c4cb3: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4cb6: add edx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c4cb8: lea eax, [ecx + edx*4]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c4cbb: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.eax >>> 0)); // 8c4cc1: push eax
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4cc2: call 0x84aeb0
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4cc7: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4cca: test eax, eax
        if (R.zf) { pc = 0x8c4d0d; continue; } // 8c4ccc: je 0x8c4d0d
        pc = 0x8c4cce; continue;
      case 0x8c4cce:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4cce: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8c4cd1: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4cd4: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4cd7: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4cdc: test eax, eax
        if (R.zf) { pc = 0x8c4d0d; continue; } // 8c4cde: je 0x8c4d0d
        pc = 0x8c4ce0; continue;
      case 0x8c4ce0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8c4ce0: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4ce2: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4ce8: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4ceb: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4cee: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c4cf1: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.ebp + 0x856) | 0) >>> 0)) | 0; // 8c4cf4: mov ecx, dword ptr [ebp + 0x856]
        R.push((R.edx >>> 0)); // 8c4cfa: push edx
        R.push((R.ebx >>> 0)); // 8c4cfb: push ebx
        R.call(0x84aeb0, { n: 2, thisEcx: true, calleeClean: true }); // 8c4cfc: call 0x84aeb0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4d01: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4d04: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4d09: test eax, eax
        if (!R.zf) { pc = 0x8c4ce0; continue; } // 8c4d0b: jne 0x8c4ce0
        pc = 0x8c4d0d; continue;
      case 0x8c4d0d:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c4d0d: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c4d10: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4d16: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c4d18: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c4d1b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c4d1e: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c4d20: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c4d23: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c4d24: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4d27: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4d2a: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4d2d: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4d30: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4d35: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4d38: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4d39: mov ecx, dword ptr [0xae1050]
        R.call(0x4cca70, { n: 2, thisEcx: true, calleeClean: true }); // 8c4d3f: call 0x4cca70
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4d44: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.esi + 0x10) | 0) >>> 0, 0x0); // 8c4d47: mov byte ptr [esi + 0x10], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4d4b: test eax, eax
        if (R.zf) { pc = 0x8c4d98; continue; } // 8c4d4d: je 0x8c4d98
        pc = 0x8c4d4f; continue;
      case 0x8c4d4f:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c4d4f: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c4d52: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4d55: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4d58: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4d5d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4d5f: test edi, edi
        if (R.zf) { pc = 0x8c4d98; continue; } // 8c4d61: je 0x8c4d98
        pc = 0x8c4d63; continue;
      case 0x8c4d63:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 8c4d63: mov eax, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 8c4d66: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c4d67: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4d69: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c4d6c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c4d6f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c4d72: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c4d77: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c4d7a: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c4d7b: mov ecx, dword ptr [0xae1050]
        R.call(0x4ccb30, { n: 2, thisEcx: true, calleeClean: true }); // 8c4d81: call 0x4ccb30
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 8c4d86: mov byte ptr [edi + 4], 0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c4d8a: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4d8d: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c4d92: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c4d94: test edi, edi
        if (!R.zf) { pc = 0x8c4d63; continue; } // 8c4d96: jne 0x8c4d63
        pc = 0x8c4d98; continue;
      case 0x8c4d98:
        R.push(0x0); // 8c4d98: push 0
        R.push(0xa); // 8c4d9a: push 0xa
        R.push((R.esi >>> 0)); // 8c4d9c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4d9d: mov ecx, ebp
        R.call(0x8c6220, { n: 3, thisEcx: true, calleeClean: true }); // 8c4d9f: call 0x8c6220
        R.edx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 8c4da4: mov edx, dword ptr [esp + 0x104]
        R.push(0xb); // 8c4dab: push 0xb
        R.push((R.edx >>> 0)); // 8c4dad: push edx
        R.push((R.esi >>> 0)); // 8c4dae: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 8c4daf: mov ecx, ebp
        R.call(0x8de790, { n: 3, thisEcx: true, calleeClean: true }); // 8c4db1: call 0x8de790
        pc = 0x8c4db6; continue;
      case 0x8c4db6:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4db6: lea ecx, [esp + 0x10]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c4dba: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c4dbf: test eax, eax
        if (!R.zf) { pc = 0x8c4c3e; continue; } // 8c4dc1: jne 0x8c4c3e
        pc = 0x8c4dc7; continue;
      case 0x8c4dc7:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c4dc7: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8c4dcb: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 8c4dcf: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8c4dd2: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 8c4dd3: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8c4dd7: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x8c4bf0; continue; } // 8c4ddb: jne 0x8c4bf0
        pc = 0x8c4de1; continue;
      case 0x8c4de1:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 8c4de1: lea ecx, [esp + 0x10]
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0xffffffff); // 8c4de5: mov dword ptr [esp + 0xfc], 0xffffffff
        R.call(0x68d040, { n: 60, thisEcx: true, calleeClean: false }); // 8c4df0: call 0x68d040
        R.esi = (R.pop()) | 0; // 8c4df5: pop esi
        pc = 0x8c4df6; continue;
      case 0x8c4df6:
        R.ecx = (R.m.u32(((R.esp + 0xf0) | 0) >>> 0)) | 0; // 8c4df6: mov ecx, dword ptr [esp + 0xf0]
        R.edi = (R.pop()) | 0; // 8c4dfd: pop edi
        R.ebp = (R.pop()) | 0; // 8c4dfe: pop ebp
        R.ebx = (R.pop()) | 0; // 8c4dff: pop ebx
        /* fs */ // 8c4e00: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xf0, 32)) | 0; // 8c4e07: add esp, 0xf0
        return R.ret(1); // 8c4e0d: ret 4
      default: throw new Error(`f_8c4950: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
