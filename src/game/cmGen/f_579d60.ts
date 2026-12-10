// 0x579d60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_579d60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x579d60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x579d60:
        R.esp = (R.sub((R.esp >>> 0), 0x6c, 32)) | 0; // 579d60: sub esp, 0x6c
        R.push((R.ebp >>> 0)); // 579d63: push ebp
        R.push((R.esi >>> 0)); // 579d64: push esi
        R.esi = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 579d65: mov esi, dword ptr [esp + 0x7c]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 579d69: mov dword ptr [esp + 0xc], ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 579d6d: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 579d73: push edi
        R.push((R.esi >>> 0)); // 579d74: push esi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 579d75: mov byte ptr [esp + 0x13], 0
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 579d7a: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579d7f: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 579d81: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x579fc0; continue; } // 579d86: je 0x579fc0
        pc = 0x579d8c; continue;
      case 0x579d8c:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579d8c: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 579d8f: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 579d95: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 579d97: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 579d9a: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 579d9d: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 579d9f: lea eax, [edx + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579da2: test eax, eax
        if (R.zf) { pc = 0x579fc0; continue; } // 579da4: je 0x579fc0
        pc = 0x579daa; continue;
      case 0x579daa:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 579daa: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 579db0: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 579db1: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579db6: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 579db8: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x579dd7; continue; } // 579dbd: je 0x579dd7
        pc = 0x579dbf; continue;
      case 0x579dbf:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579dbf: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 579dc2: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 579dc8: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 579dcb: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 579dce: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 579dd0: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 579dd2: lea eax, [edx + ecx*4]
        pc = 0x579dd9; continue; // 579dd5: jmp 0x579dd9
      case 0x579dd7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579dd7: xor eax, eax
        pc = 0x579dd9; continue;
      case 0x579dd9:
        R.ebp = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 579dd9: mov ebp, dword ptr [esp + 0x7c]
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 579ddd: mov edx, dword ptr [eax + 0x57]
        R.ecx = (R.m.u32(((R.ebp + 0x57) | 0) >>> 0)) | 0; // 579de0: mov ecx, dword ptr [ebp + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 579de3: cmp ecx, edx
        if (!R.zf) { pc = 0x579e46; continue; } // 579de5: jne 0x579e46
        pc = 0x579de7; continue;
      case 0x579de7:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 579de7: test ecx, ecx
        if (R.zf) { pc = 0x579e46; continue; } // 579de9: je 0x579e46
        pc = 0x579deb; continue;
      case 0x579deb:
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 579deb: mov eax, dword ptr [0x9cf5bc]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 579df0: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 579df2: cmp edx, eax
        if (!R.zf) { pc = 0x579e46; continue; } // 579df4: jne 0x579e46
        pc = 0x579df6; continue;
      case 0x579df6:
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 579df6: mov edx, dword ptr [esp + 0x84]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 579dfd: test edx, edx
        if (R.zf) { pc = 0x579e2b; continue; } // 579dff: je 0x579e2b
        pc = 0x579e01; continue;
      case 0x579e01:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 579e01: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 579e04: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 579e07: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 579e0a: sub ecx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 579e0c: mov eax, dword ptr [0xae23d0]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 579e11: add eax, ecx
        R.ecx = (((R.m.u8(((R.eax + 0x37) | 0) >>> 0)) << 24 >> 24)) | 0; // 579e13: movsx ecx, byte ptr [eax + 0x37]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 579e17: add eax, 4
        R.push((R.eax >>> 0)); // 579e1a: push eax
        R.push((R.ecx >>> 0)); // 579e1b: push ecx
        R.push((R.ecx >>> 0)); // 579e1c: push ecx
        R.push(0x9c4590); // 579e1d: push 0x9c4590
        R.push((R.edx >>> 0)); // 579e22: push edx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 579e23: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579e28: add esp, 0x14
        pc = 0x579e2b; continue;
      case 0x579e2b:
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 579e2b: mov eax, dword ptr [esp + 0x88]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579e32: test eax, eax
        if (R.zf) { pc = 0x579e3b; continue; } // 579e34: je 0x579e3b
        pc = 0x579e36; continue;
      case 0x579e36:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1d); // 579e36: mov word ptr [eax], 0x1d
        pc = 0x579e3b; continue;
      case 0x579e3b:
        R.edi = (R.pop()) | 0; // 579e3b: pop edi
        R.esi = (R.pop()) | 0; // 579e3c: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579e3d: xor eax, eax
        R.ebp = (R.pop()) | 0; // 579e3f: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 579e40: add esp, 0x6c
        return R.ret(4); // 579e43: ret 0x10
      case 0x579e46:
        R.edx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 579e46: mov edx, dword ptr [0xde1f54]
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 579e4c: mov ecx, dword ptr [ebp]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 579e4f: shl ecx, 4
        R.eax = (R.m.u32(((R.edx + 0x91c) | 0) >>> 0)) | 0; // 579e52: mov eax, dword ptr [edx + 0x91c]
        R.sub(R.m.u8(((R.ecx + R.eax) | 0) >>> 0), 0x5, 8); // 579e58: cmp byte ptr [ecx + eax], 5
        if (R.cL) { pc = 0x579e9c; continue; } // 579e5c: jl 0x579e9c
        pc = 0x579e5e; continue;
      case 0x579e5e:
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 579e5e: mov ecx, dword ptr [esp + 0x84]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 579e65: test ecx, ecx
        if (R.zf) { pc = 0x579e81; continue; } // 579e67: je 0x579e81
        pc = 0x579e69; continue;
      case 0x579e69:
        R.eax = (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 579e69: movsx eax, byte ptr [ebp + 0x52]
        R.ebp = (R.add((R.ebp >>> 0), 0x38, 32)) | 0; // 579e6d: add ebp, 0x38
        R.push((R.ebp >>> 0)); // 579e70: push ebp
        R.push((R.eax >>> 0)); // 579e71: push eax
        R.push((R.eax >>> 0)); // 579e72: push eax
        R.push(0x9c4534); // 579e73: push 0x9c4534
        R.push((R.ecx >>> 0)); // 579e78: push ecx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 579e79: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579e7e: add esp, 0x14
        pc = 0x579e81; continue;
      case 0x579e81:
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 579e81: mov eax, dword ptr [esp + 0x88]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579e88: test eax, eax
        if (R.zf) { pc = 0x579e91; continue; } // 579e8a: je 0x579e91
        pc = 0x579e8c; continue;
      case 0x579e8c:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1e); // 579e8c: mov word ptr [eax], 0x1e
        pc = 0x579e91; continue;
      case 0x579e91:
        R.edi = (R.pop()) | 0; // 579e91: pop edi
        R.esi = (R.pop()) | 0; // 579e92: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579e93: xor eax, eax
        R.ebp = (R.pop()) | 0; // 579e95: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 579e96: add esp, 0x6c
        return R.ret(4); // 579e99: ret 0x10
      case 0x579e9c:
        R.push((R.ebx >>> 0)); // 579e9c: push ebx
        R.edi = (((R.ebp + 0xd7) | 0)) | 0; // 579e9d: lea edi, [ebp + 0xd7]
        R.ebx = (0x32) | 0; // 579ea3: mov ebx, 0x32
        pc = 0x579ea8; continue;
      case 0x579ea8:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 579ea8: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 579eaa: test esi, esi
        if (R.zf) { pc = 0x579f0b; continue; } // 579eac: je 0x579f0b
        pc = 0x579eae; continue;
      case 0x579eae:
        R.eax = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 579eae: mov eax, dword ptr [esp + 0x84]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579eb5: test eax, eax
        if (R.zf) { pc = 0x579ec4; continue; } // 579eb7: je 0x579ec4
        pc = 0x579eb9; continue;
      case 0x579eb9:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 579eb9: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 579ebb: mov eax, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 579ec0: cmp ecx, eax
        if (!R.cL) { pc = 0x579f0b; continue; } // 579ec2: jge 0x579f0b
        pc = 0x579ec4; continue;
      case 0x579ec4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 579ec4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 579eca: push esi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 579ecb: call 0x4cf6d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579ed0: test eax, eax
        if (R.zf) { pc = 0x579f0b; continue; } // 579ed2: je 0x579f0b
        pc = 0x579ed4; continue;
      case 0x579ed4:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 579ed4: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 579eda: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 579edb: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579ee0: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 579ee2: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x579f01; continue; } // 579ee7: je 0x579f01
        pc = 0x579ee9; continue;
      case 0x579ee9:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 579ee9: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 579eec: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 579ef2: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 579ef5: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 579ef8: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 579efa: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 579efc: lea eax, [ecx + edx*4]
        pc = 0x579f03; continue; // 579eff: jmp 0x579f03
      case 0x579f01:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579f01: xor eax, eax
        pc = 0x579f03; continue;
      case 0x579f03:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 579f03: cmp eax, ebp
        if (R.zf) { pc = 0x579f0b; continue; } // 579f05: je 0x579f0b
        pc = 0x579f07; continue;
      case 0x579f07:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 579f07: inc byte ptr [esp + 0x13]
        pc = 0x579f0b; continue;
      case 0x579f0b:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 579f0b: add edi, 4
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 579f0e: dec ebx
        if (!R.zf) { pc = 0x579ea8; continue; } // 579f0f: jne 0x579ea8
        pc = 0x579f11; continue;
      case 0x579f11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 579f11: mov al, byte ptr [esp + 0x13]
        R.ebx = (R.pop()) | 0; // 579f15: pop ebx
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 579f16: cmp al, 1
        if (R.cLE) { pc = 0x579f58; continue; } // 579f18: jle 0x579f58
        pc = 0x579f1a; continue;
      case 0x579f1a:
        R.ecx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 579f1a: mov ecx, dword ptr [esp + 0x84]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 579f21: test ecx, ecx
        if (R.zf) { pc = 0x579f3d; continue; } // 579f23: je 0x579f3d
        pc = 0x579f25; continue;
      case 0x579f25:
        R.eax = (((R.m.u8(((R.ebp + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 579f25: movsx eax, byte ptr [ebp + 0x52]
        R.ebp = (R.add((R.ebp >>> 0), 0x38, 32)) | 0; // 579f29: add ebp, 0x38
        R.push((R.ebp >>> 0)); // 579f2c: push ebp
        R.push((R.eax >>> 0)); // 579f2d: push eax
        R.push((R.eax >>> 0)); // 579f2e: push eax
        R.push(0x9c44d4); // 579f2f: push 0x9c44d4
        R.push((R.ecx >>> 0)); // 579f34: push ecx
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 579f35: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579f3a: add esp, 0x14
        pc = 0x579f3d; continue;
      case 0x579f3d:
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 579f3d: mov eax, dword ptr [esp + 0x88]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579f44: test eax, eax
        if (R.zf) { pc = 0x579f4d; continue; } // 579f46: je 0x579f4d
        pc = 0x579f48; continue;
      case 0x579f48:
        R.m.w16(((R.eax) | 0) >>> 0, 0x26); // 579f48: mov word ptr [eax], 0x26
        pc = 0x579f4d; continue;
      case 0x579f4d:
        R.edi = (R.pop()) | 0; // 579f4d: pop edi
        R.esi = (R.pop()) | 0; // 579f4e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579f4f: xor eax, eax
        R.ebp = (R.pop()) | 0; // 579f51: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 579f52: add esp, 0x6c
        return R.ret(4); // 579f55: ret 0x10
      case 0x579f58:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 579f58: mov edi, dword ptr [esp + 0x10]
        R.push(0x0); // 579f5c: push 0
        R.push(0xae2c90); // 579f5e: push 0xae2c90
        R.ecx = ((R.edi >>> 0)) | 0; // 579f63: mov ecx, edi
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 579f65: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579f6a: test eax, eax
        if (!R.zf) { pc = 0x579fc0; continue; } // 579f6c: jne 0x579fc0
        pc = 0x579f6e; continue;
      case 0x579f6e:
        R.esi = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 579f6e: mov esi, dword ptr [esp + 0x84]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 579f75: test esi, esi
        if (R.zf) { pc = 0x579fa5; continue; } // 579f77: je 0x579fa5
        pc = 0x579f79; continue;
      case 0x579f79:
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 579f79: mov eax, dword ptr [edi + 0xa]
        R.push(0x2); // 579f7c: push 2
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 579f7e: lea edx, [esp + 0x18]
        R.push(0x64); // 579f82: push 0x64
        R.push((R.edx >>> 0)); // 579f84: push edx
        R.push((R.eax >>> 0)); // 579f85: push eax
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 579f86: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 579f8b: add esp, 0x10
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 579f8e: lea ecx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 579f92: push ecx
        R.push(0x64); // 579f93: push 0x64
        R.push(0x64); // 579f95: push 0x64
        R.push(0x987d38); // 579f97: push 0x987d38
        R.push((R.esi >>> 0)); // 579f9c: push esi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 579f9d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 579fa2: add esp, 0x14
        pc = 0x579fa5; continue;
      case 0x579fa5:
        R.eax = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 579fa5: mov eax, dword ptr [esp + 0x88]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 579fac: test eax, eax
        if (R.zf) { pc = 0x579fb5; continue; } // 579fae: je 0x579fb5
        pc = 0x579fb0; continue;
      case 0x579fb0:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 579fb0: mov word ptr [eax], 9
        pc = 0x579fb5; continue;
      case 0x579fb5:
        R.edi = (R.pop()) | 0; // 579fb5: pop edi
        R.esi = (R.pop()) | 0; // 579fb6: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 579fb7: xor eax, eax
        R.ebp = (R.pop()) | 0; // 579fb9: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 579fba: add esp, 0x6c
        return R.ret(4); // 579fbd: ret 0x10
      case 0x579fc0:
        R.edi = (R.pop()) | 0; // 579fc0: pop edi
        R.esi = (R.pop()) | 0; // 579fc1: pop esi
        R.eax = (0x1) | 0; // 579fc2: mov eax, 1
        R.ebp = (R.pop()) | 0; // 579fc7: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 579fc8: add esp, 0x6c
        return R.ret(4); // 579fcb: ret 0x10
      default: throw new Error(`f_579d60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
