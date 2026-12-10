// 0x540a50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540a50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540a50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x540a50:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 540a50: mov ecx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 540a54: sub esp, 0x200
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 540a5a: test ecx, ecx
        if (!R.zf) { pc = 0x540aca; continue; } // 540a5c: jne 0x540aca
        pc = 0x540a5e; continue;
      case 0x540a5e:
        R.eax = (((R.esp) | 0)) | 0; // 540a5e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 540a62: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 540a69: push eax
        R.push((R.ecx >>> 0)); // 540a6a: push ecx
        R.push(0x0); // 540a6b: push 0
        R.push(0x0); // 540a6d: push 0
        R.push(0x9b5ac8); // 540a6f: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 540a74: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 540a79: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 540a7c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 540a80: lea eax, [esp + 0x100]
        R.push(0x43c9); // 540a87: push 0x43c9
        R.push((R.edx >>> 0)); // 540a8c: push edx
        R.push((R.eax >>> 0)); // 540a8d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 540a8e: call 0x90d130
        R.push((R.eax >>> 0)); // 540a93: push eax
        R.push(0x9870e8); // 540a94: push 0x9870e8
        R.push(0xae24d0); // 540a99: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 540a9e: call 0x944c9f
        R.push(0x0); // 540aa3: push 0
        R.push(0xae24d0); // 540aa5: push 0xae24d0
        R.push(0x9870e0); // 540aaa: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 540aaf: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 540ab4: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 540ab7: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 540ac1: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540ac3: add esp, 0x200
        return R.ret(0); // 540ac9: ret 
      case 0x540aca:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 540aca: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 540acd: test eax, eax
        if (!R.zf) { pc = 0x540ad8; continue; } // 540acf: jne 0x540ad8
        pc = 0x540ad1; continue;
      case 0x540ad1:
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540ad1: add esp, 0x200
        return R.ret(0); // 540ad7: ret 
      case 0x540ad8:
        R.edx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 540ad8: mov edx, dword ptr [esp + 0x20c]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 540adf: test edx, edx
        if (R.zf) { pc = 0x540af6; continue; } // 540ae1: je 0x540af6
        pc = 0x540ae3; continue;
      case 0x540ae3:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x244) | 0) >>> 0)) & 0xff) << 0)) | 0; // 540ae3: mov dl, byte ptr [ecx + 0x244]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 540ae9: test dl, dl
        if (!R.zf) { pc = 0x540af6; continue; } // 540aeb: jne 0x540af6
        pc = 0x540aed; continue;
      case 0x540aed:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 540aed: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540aef: add esp, 0x200
        return R.ret(0); // 540af5: ret 
      case 0x540af6:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 540af6: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 540af8: mov edx, dword ptr [0x9cf488]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 540afe: cmp eax, edx
        if (R.zf) { pc = 0x540b1b; continue; } // 540b00: je 0x540b1b
        pc = 0x540b02; continue;
      case 0x540b02:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf314) | 0) >>> 0), 32); // 540b02: cmp eax, dword ptr [0x9cf314]
        if (R.zf) { pc = 0x540b1b; continue; } // 540b08: je 0x540b1b
        pc = 0x540b0a; continue;
      case 0x540b0a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf434) | 0) >>> 0), 32); // 540b0a: cmp eax, dword ptr [0x9cf434]
        if (R.zf) { pc = 0x540b1b; continue; } // 540b10: je 0x540b1b
        pc = 0x540b12; continue;
      case 0x540b12:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 540b12: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540b14: add esp, 0x200
        return R.ret(0); // 540b1a: ret 
      case 0x540b1b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 540b1b: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9d012c) | 0) >>> 0)) | 0; // 540b1d: mov edx, dword ptr [0x9d012c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 540b23: cmp eax, edx
        if (R.zf) { pc = 0x541871; continue; } // 540b25: je 0x541871
        pc = 0x540b2b; continue;
      case 0x540b2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0120) | 0) >>> 0), 32); // 540b2b: cmp eax, dword ptr [0x9d0120]
        if (R.zf) { pc = 0x541871; continue; } // 540b31: je 0x541871
        pc = 0x540b37; continue;
      case 0x540b37:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0138) | 0) >>> 0), 32); // 540b37: cmp eax, dword ptr [0x9d0138]
        if (R.zf) { pc = 0x541871; continue; } // 540b3d: je 0x541871
        pc = 0x540b43; continue;
      case 0x540b43:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0140) | 0) >>> 0), 32); // 540b43: cmp eax, dword ptr [0x9d0140]
        if (R.zf) { pc = 0x541871; continue; } // 540b49: je 0x541871
        pc = 0x540b4f; continue;
      case 0x540b4f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0148) | 0) >>> 0), 32); // 540b4f: cmp eax, dword ptr [0x9d0148]
        if (R.zf) { pc = 0x541871; continue; } // 540b55: je 0x541871
        pc = 0x540b5b; continue;
      case 0x540b5b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0150) | 0) >>> 0), 32); // 540b5b: cmp eax, dword ptr [0x9d0150]
        if (R.zf) { pc = 0x541871; continue; } // 540b61: je 0x541871
        pc = 0x540b67; continue;
      case 0x540b67:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0158) | 0) >>> 0), 32); // 540b67: cmp eax, dword ptr [0x9d0158]
        if (R.zf) { pc = 0x541871; continue; } // 540b6d: je 0x541871
        pc = 0x540b73; continue;
      case 0x540b73:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0160) | 0) >>> 0), 32); // 540b73: cmp eax, dword ptr [0x9d0160]
        if (R.zf) { pc = 0x541871; continue; } // 540b79: je 0x541871
        pc = 0x540b7f; continue;
      case 0x540b7f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0168) | 0) >>> 0), 32); // 540b7f: cmp eax, dword ptr [0x9d0168]
        if (R.zf) { pc = 0x541871; continue; } // 540b85: je 0x541871
        pc = 0x540b8b; continue;
      case 0x540b8b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0170) | 0) >>> 0), 32); // 540b8b: cmp eax, dword ptr [0x9d0170]
        if (R.zf) { pc = 0x541871; continue; } // 540b91: je 0x541871
        pc = 0x540b97; continue;
      case 0x540b97:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0178) | 0) >>> 0), 32); // 540b97: cmp eax, dword ptr [0x9d0178]
        if (R.zf) { pc = 0x541871; continue; } // 540b9d: je 0x541871
        pc = 0x540ba3; continue;
      case 0x540ba3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0180) | 0) >>> 0), 32); // 540ba3: cmp eax, dword ptr [0x9d0180]
        if (R.zf) { pc = 0x541871; continue; } // 540ba9: je 0x541871
        pc = 0x540baf; continue;
      case 0x540baf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0188) | 0) >>> 0), 32); // 540baf: cmp eax, dword ptr [0x9d0188]
        if (R.zf) { pc = 0x541871; continue; } // 540bb5: je 0x541871
        pc = 0x540bbb; continue;
      case 0x540bbb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0190) | 0) >>> 0), 32); // 540bbb: cmp eax, dword ptr [0x9d0190]
        if (R.zf) { pc = 0x541871; continue; } // 540bc1: je 0x541871
        pc = 0x540bc7; continue;
      case 0x540bc7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0198) | 0) >>> 0), 32); // 540bc7: cmp eax, dword ptr [0x9d0198]
        if (R.zf) { pc = 0x541871; continue; } // 540bcd: je 0x541871
        pc = 0x540bd3; continue;
      case 0x540bd3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 540bd3: cmp eax, dword ptr [0x9d0128]
        if (R.zf) { pc = 0x541871; continue; } // 540bd9: je 0x541871
        pc = 0x540bdf; continue;
      case 0x540bdf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0254) | 0) >>> 0), 32); // 540bdf: cmp eax, dword ptr [0x9d0254]
        if (R.zf) { pc = 0x541871; continue; } // 540be5: je 0x541871
        pc = 0x540beb; continue;
      case 0x540beb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e4) | 0) >>> 0), 32); // 540beb: cmp eax, dword ptr [0x9d02e4]
        if (R.zf) { pc = 0x541871; continue; } // 540bf1: je 0x541871
        pc = 0x540bf7; continue;
      case 0x540bf7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ac) | 0) >>> 0), 32); // 540bf7: cmp eax, dword ptr [0x9d03ac]
        if (R.zf) { pc = 0x541871; continue; } // 540bfd: je 0x541871
        pc = 0x540c03; continue;
      case 0x540c03:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b4) | 0) >>> 0), 32); // 540c03: cmp eax, dword ptr [0x9d03b4]
        if (R.zf) { pc = 0x541871; continue; } // 540c09: je 0x541871
        pc = 0x540c0f; continue;
      case 0x540c0f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03bc) | 0) >>> 0), 32); // 540c0f: cmp eax, dword ptr [0x9d03bc]
        if (R.zf) { pc = 0x541871; continue; } // 540c15: je 0x541871
        pc = 0x540c1b; continue;
      case 0x540c1b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c4) | 0) >>> 0), 32); // 540c1b: cmp eax, dword ptr [0x9d03c4]
        if (R.zf) { pc = 0x541871; continue; } // 540c21: je 0x541871
        pc = 0x540c27; continue;
      case 0x540c27:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 540c27: cmp eax, dword ptr [0x9d0124]
        if (R.zf) { pc = 0x541871; continue; } // 540c2d: je 0x541871
        pc = 0x540c33; continue;
      case 0x540c33:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d8) | 0) >>> 0), 32); // 540c33: cmp eax, dword ptr [0x9d03d8]
        if (R.zf) { pc = 0x541871; continue; } // 540c39: je 0x541871
        pc = 0x540c3f; continue;
      case 0x540c3f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e0) | 0) >>> 0), 32); // 540c3f: cmp eax, dword ptr [0x9d03e0]
        if (R.zf) { pc = 0x541871; continue; } // 540c45: je 0x541871
        pc = 0x540c4b; continue;
      case 0x540c4b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e8) | 0) >>> 0), 32); // 540c4b: cmp eax, dword ptr [0x9d03e8]
        if (R.zf) { pc = 0x541871; continue; } // 540c51: je 0x541871
        pc = 0x540c57; continue;
      case 0x540c57:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f0) | 0) >>> 0), 32); // 540c57: cmp eax, dword ptr [0x9d03f0]
        if (R.zf) { pc = 0x541871; continue; } // 540c5d: je 0x541871
        pc = 0x540c63; continue;
      case 0x540c63:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f8) | 0) >>> 0), 32); // 540c63: cmp eax, dword ptr [0x9d03f8]
        if (R.zf) { pc = 0x541871; continue; } // 540c69: je 0x541871
        pc = 0x540c6f; continue;
      case 0x540c6f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0400) | 0) >>> 0), 32); // 540c6f: cmp eax, dword ptr [0x9d0400]
        if (R.zf) { pc = 0x541871; continue; } // 540c75: je 0x541871
        pc = 0x540c7b; continue;
      case 0x540c7b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0408) | 0) >>> 0), 32); // 540c7b: cmp eax, dword ptr [0x9d0408]
        if (R.zf) { pc = 0x541871; continue; } // 540c81: je 0x541871
        pc = 0x540c87; continue;
      case 0x540c87:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0410) | 0) >>> 0), 32); // 540c87: cmp eax, dword ptr [0x9d0410]
        if (R.zf) { pc = 0x541871; continue; } // 540c8d: je 0x541871
        pc = 0x540c93; continue;
      case 0x540c93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0418) | 0) >>> 0), 32); // 540c93: cmp eax, dword ptr [0x9d0418]
        if (R.zf) { pc = 0x541871; continue; } // 540c99: je 0x541871
        pc = 0x540c9f; continue;
      case 0x540c9f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cdc) | 0) >>> 0), 32); // 540c9f: cmp eax, dword ptr [0xb63cdc]
        if (R.zf) { pc = 0x541871; continue; } // 540ca5: je 0x541871
        pc = 0x540cab; continue;
      case 0x540cab:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cbc) | 0) >>> 0), 32); // 540cab: cmp eax, dword ptr [0xb63cbc]
        if (R.zf) { pc = 0x541871; continue; } // 540cb1: je 0x541871
        pc = 0x540cb7; continue;
      case 0x540cb7:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce8) | 0) >>> 0), 32); // 540cb7: cmp eax, dword ptr [0xb63ce8]
        if (R.zf) { pc = 0x541871; continue; } // 540cbd: je 0x541871
        pc = 0x540cc3; continue;
      case 0x540cc3:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd8) | 0) >>> 0), 32); // 540cc3: cmp eax, dword ptr [0xb63cd8]
        if (R.zf) { pc = 0x541871; continue; } // 540cc9: je 0x541871
        pc = 0x540ccf; continue;
      case 0x540ccf:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb4) | 0) >>> 0), 32); // 540ccf: cmp eax, dword ptr [0xb63cb4]
        if (R.zf) { pc = 0x541871; continue; } // 540cd5: je 0x541871
        pc = 0x540cdb; continue;
      case 0x540cdb:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd4) | 0) >>> 0), 32); // 540cdb: cmp eax, dword ptr [0xb63cd4]
        if (R.zf) { pc = 0x541871; continue; } // 540ce1: je 0x541871
        pc = 0x540ce7; continue;
      case 0x540ce7:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce4) | 0) >>> 0), 32); // 540ce7: cmp eax, dword ptr [0xb63ce4]
        if (R.zf) { pc = 0x541871; continue; } // 540ced: je 0x541871
        pc = 0x540cf3; continue;
      case 0x540cf3:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf0) | 0) >>> 0), 32); // 540cf3: cmp eax, dword ptr [0xb63cf0]
        if (R.zf) { pc = 0x541871; continue; } // 540cf9: je 0x541871
        pc = 0x540cff; continue;
      case 0x540cff:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc0) | 0) >>> 0), 32); // 540cff: cmp eax, dword ptr [0xb63cc0]
        if (R.zf) { pc = 0x541871; continue; } // 540d05: je 0x541871
        pc = 0x540d0b; continue;
      case 0x540d0b:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc8) | 0) >>> 0), 32); // 540d0b: cmp eax, dword ptr [0xb63cc8]
        if (R.zf) { pc = 0x541871; continue; } // 540d11: je 0x541871
        pc = 0x540d17; continue;
      case 0x540d17:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce0) | 0) >>> 0), 32); // 540d17: cmp eax, dword ptr [0xb63ce0]
        if (R.zf) { pc = 0x541871; continue; } // 540d1d: je 0x541871
        pc = 0x540d23; continue;
      case 0x540d23:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc4) | 0) >>> 0), 32); // 540d23: cmp eax, dword ptr [0xb63cc4]
        if (R.zf) { pc = 0x541871; continue; } // 540d29: je 0x541871
        pc = 0x540d2f; continue;
      case 0x540d2f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cfc) | 0) >>> 0), 32); // 540d2f: cmp eax, dword ptr [0xb63cfc]
        if (R.zf) { pc = 0x541871; continue; } // 540d35: je 0x541871
        pc = 0x540d3b; continue;
      case 0x540d3b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a4) | 0) >>> 0), 32); // 540d3b: cmp eax, dword ptr [0x9d02a4]
        if (R.zf) { pc = 0x541871; continue; } // 540d41: je 0x541871
        pc = 0x540d47; continue;
      case 0x540d47:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02ac) | 0) >>> 0), 32); // 540d47: cmp eax, dword ptr [0x9d02ac]
        if (R.zf) { pc = 0x541871; continue; } // 540d4d: je 0x541871
        pc = 0x540d53; continue;
      case 0x540d53:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b4) | 0) >>> 0), 32); // 540d53: cmp eax, dword ptr [0x9d02b4]
        if (R.zf) { pc = 0x541871; continue; } // 540d59: je 0x541871
        pc = 0x540d5f; continue;
      case 0x540d5f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02bc) | 0) >>> 0), 32); // 540d5f: cmp eax, dword ptr [0x9d02bc]
        if (R.zf) { pc = 0x541871; continue; } // 540d65: je 0x541871
        pc = 0x540d6b; continue;
      case 0x540d6b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c4) | 0) >>> 0), 32); // 540d6b: cmp eax, dword ptr [0x9d02c4]
        if (R.zf) { pc = 0x541871; continue; } // 540d71: je 0x541871
        pc = 0x540d77; continue;
      case 0x540d77:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02cc) | 0) >>> 0), 32); // 540d77: cmp eax, dword ptr [0x9d02cc]
        if (R.zf) { pc = 0x541871; continue; } // 540d7d: je 0x541871
        pc = 0x540d83; continue;
      case 0x540d83:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d4) | 0) >>> 0), 32); // 540d83: cmp eax, dword ptr [0x9d02d4]
        if (R.zf) { pc = 0x541871; continue; } // 540d89: je 0x541871
        pc = 0x540d8f; continue;
      case 0x540d8f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02dc) | 0) >>> 0), 32); // 540d8f: cmp eax, dword ptr [0x9d02dc]
        if (R.zf) { pc = 0x541871; continue; } // 540d95: je 0x541871
        pc = 0x540d9b; continue;
      case 0x540d9b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0440) | 0) >>> 0), 32); // 540d9b: cmp eax, dword ptr [0x9d0440]
        if (R.zf) { pc = 0x541871; continue; } // 540da1: je 0x541871
        pc = 0x540da7; continue;
      case 0x540da7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0448) | 0) >>> 0), 32); // 540da7: cmp eax, dword ptr [0x9d0448]
        if (R.zf) { pc = 0x541871; continue; } // 540dad: je 0x541871
        pc = 0x540db3; continue;
      case 0x540db3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0450) | 0) >>> 0), 32); // 540db3: cmp eax, dword ptr [0x9d0450]
        if (R.zf) { pc = 0x541871; continue; } // 540db9: je 0x541871
        pc = 0x540dbf; continue;
      case 0x540dbf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0458) | 0) >>> 0), 32); // 540dbf: cmp eax, dword ptr [0x9d0458]
        if (R.zf) { pc = 0x541871; continue; } // 540dc5: je 0x541871
        pc = 0x540dcb; continue;
      case 0x540dcb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0460) | 0) >>> 0), 32); // 540dcb: cmp eax, dword ptr [0x9d0460]
        if (R.zf) { pc = 0x541871; continue; } // 540dd1: je 0x541871
        pc = 0x540dd7; continue;
      case 0x540dd7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0468) | 0) >>> 0), 32); // 540dd7: cmp eax, dword ptr [0x9d0468]
        if (R.zf) { pc = 0x541871; continue; } // 540ddd: je 0x541871
        pc = 0x540de3; continue;
      case 0x540de3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0470) | 0) >>> 0), 32); // 540de3: cmp eax, dword ptr [0x9d0470]
        if (R.zf) { pc = 0x541871; continue; } // 540de9: je 0x541871
        pc = 0x540def; continue;
      case 0x540def:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0478) | 0) >>> 0), 32); // 540def: cmp eax, dword ptr [0x9d0478]
        if (R.zf) { pc = 0x541871; continue; } // 540df5: je 0x541871
        pc = 0x540dfb; continue;
      case 0x540dfb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0480) | 0) >>> 0), 32); // 540dfb: cmp eax, dword ptr [0x9d0480]
        if (R.zf) { pc = 0x541871; continue; } // 540e01: je 0x541871
        pc = 0x540e07; continue;
      case 0x540e07:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0488) | 0) >>> 0), 32); // 540e07: cmp eax, dword ptr [0x9d0488]
        if (R.zf) { pc = 0x541871; continue; } // 540e0d: je 0x541871
        pc = 0x540e13; continue;
      case 0x540e13:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0490) | 0) >>> 0), 32); // 540e13: cmp eax, dword ptr [0x9d0490]
        if (R.zf) { pc = 0x541871; continue; } // 540e19: je 0x541871
        pc = 0x540e1f; continue;
      case 0x540e1f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0498) | 0) >>> 0), 32); // 540e1f: cmp eax, dword ptr [0x9d0498]
        if (R.zf) { pc = 0x541871; continue; } // 540e25: je 0x541871
        pc = 0x540e2b; continue;
      case 0x540e2b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a0) | 0) >>> 0), 32); // 540e2b: cmp eax, dword ptr [0x9d04a0]
        if (R.zf) { pc = 0x541871; continue; } // 540e31: je 0x541871
        pc = 0x540e37; continue;
      case 0x540e37:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a8) | 0) >>> 0), 32); // 540e37: cmp eax, dword ptr [0x9d04a8]
        if (R.zf) { pc = 0x541871; continue; } // 540e3d: je 0x541871
        pc = 0x540e43; continue;
      case 0x540e43:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b0) | 0) >>> 0), 32); // 540e43: cmp eax, dword ptr [0x9d04b0]
        if (R.zf) { pc = 0x541871; continue; } // 540e49: je 0x541871
        pc = 0x540e4f; continue;
      case 0x540e4f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b8) | 0) >>> 0), 32); // 540e4f: cmp eax, dword ptr [0x9d04b8]
        if (R.zf) { pc = 0x541871; continue; } // 540e55: je 0x541871
        pc = 0x540e5b; continue;
      case 0x540e5b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c0) | 0) >>> 0), 32); // 540e5b: cmp eax, dword ptr [0x9d04c0]
        if (R.zf) { pc = 0x541871; continue; } // 540e61: je 0x541871
        pc = 0x540e67; continue;
      case 0x540e67:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c8) | 0) >>> 0), 32); // 540e67: cmp eax, dword ptr [0x9d04c8]
        if (R.zf) { pc = 0x541871; continue; } // 540e6d: je 0x541871
        pc = 0x540e73; continue;
      case 0x540e73:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d0) | 0) >>> 0), 32); // 540e73: cmp eax, dword ptr [0x9d04d0]
        if (R.zf) { pc = 0x541871; continue; } // 540e79: je 0x541871
        pc = 0x540e7f; continue;
      case 0x540e7f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d8) | 0) >>> 0), 32); // 540e7f: cmp eax, dword ptr [0x9d04d8]
        if (R.zf) { pc = 0x541871; continue; } // 540e85: je 0x541871
        pc = 0x540e8b; continue;
      case 0x540e8b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e0) | 0) >>> 0), 32); // 540e8b: cmp eax, dword ptr [0x9d04e0]
        if (R.zf) { pc = 0x541871; continue; } // 540e91: je 0x541871
        pc = 0x540e97; continue;
      case 0x540e97:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e8) | 0) >>> 0), 32); // 540e97: cmp eax, dword ptr [0x9d04e8]
        if (R.zf) { pc = 0x541871; continue; } // 540e9d: je 0x541871
        pc = 0x540ea3; continue;
      case 0x540ea3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f0) | 0) >>> 0), 32); // 540ea3: cmp eax, dword ptr [0x9d04f0]
        if (R.zf) { pc = 0x541871; continue; } // 540ea9: je 0x541871
        pc = 0x540eaf; continue;
      case 0x540eaf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f8) | 0) >>> 0), 32); // 540eaf: cmp eax, dword ptr [0x9d04f8]
        if (R.zf) { pc = 0x541871; continue; } // 540eb5: je 0x541871
        pc = 0x540ebb; continue;
      case 0x540ebb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0500) | 0) >>> 0), 32); // 540ebb: cmp eax, dword ptr [0x9d0500]
        if (R.zf) { pc = 0x541871; continue; } // 540ec1: je 0x541871
        pc = 0x540ec7; continue;
      case 0x540ec7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0508) | 0) >>> 0), 32); // 540ec7: cmp eax, dword ptr [0x9d0508]
        if (R.zf) { pc = 0x541871; continue; } // 540ecd: je 0x541871
        pc = 0x540ed3; continue;
      case 0x540ed3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0510) | 0) >>> 0), 32); // 540ed3: cmp eax, dword ptr [0x9d0510]
        if (R.zf) { pc = 0x541871; continue; } // 540ed9: je 0x541871
        pc = 0x540edf; continue;
      case 0x540edf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0518) | 0) >>> 0), 32); // 540edf: cmp eax, dword ptr [0x9d0518]
        if (R.zf) { pc = 0x541871; continue; } // 540ee5: je 0x541871
        pc = 0x540eeb; continue;
      case 0x540eeb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0520) | 0) >>> 0), 32); // 540eeb: cmp eax, dword ptr [0x9d0520]
        if (R.zf) { pc = 0x541871; continue; } // 540ef1: je 0x541871
        pc = 0x540ef7; continue;
      case 0x540ef7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0130) | 0) >>> 0), 32); // 540ef7: cmp eax, dword ptr [0x9d0130]
        if (R.zf) { pc = 0x54129c; continue; } // 540efd: je 0x54129c
        pc = 0x540f03; continue;
      case 0x540f03:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 540f03: cmp eax, dword ptr [0x9d0134]
        if (R.zf) { pc = 0x54129c; continue; } // 540f09: je 0x54129c
        pc = 0x540f0f; continue;
      case 0x540f0f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d013c) | 0) >>> 0), 32); // 540f0f: cmp eax, dword ptr [0x9d013c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f15: je 0x54129c
        pc = 0x540f1b; continue;
      case 0x540f1b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0144) | 0) >>> 0), 32); // 540f1b: cmp eax, dword ptr [0x9d0144]
        if (R.zf) { pc = 0x54129c; continue; } // 540f21: je 0x54129c
        pc = 0x540f27; continue;
      case 0x540f27:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d014c) | 0) >>> 0), 32); // 540f27: cmp eax, dword ptr [0x9d014c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f2d: je 0x54129c
        pc = 0x540f33; continue;
      case 0x540f33:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0154) | 0) >>> 0), 32); // 540f33: cmp eax, dword ptr [0x9d0154]
        if (R.zf) { pc = 0x54129c; continue; } // 540f39: je 0x54129c
        pc = 0x540f3f; continue;
      case 0x540f3f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d015c) | 0) >>> 0), 32); // 540f3f: cmp eax, dword ptr [0x9d015c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f45: je 0x54129c
        pc = 0x540f4b; continue;
      case 0x540f4b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0164) | 0) >>> 0), 32); // 540f4b: cmp eax, dword ptr [0x9d0164]
        if (R.zf) { pc = 0x54129c; continue; } // 540f51: je 0x54129c
        pc = 0x540f57; continue;
      case 0x540f57:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d016c) | 0) >>> 0), 32); // 540f57: cmp eax, dword ptr [0x9d016c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f5d: je 0x54129c
        pc = 0x540f63; continue;
      case 0x540f63:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0174) | 0) >>> 0), 32); // 540f63: cmp eax, dword ptr [0x9d0174]
        if (R.zf) { pc = 0x54129c; continue; } // 540f69: je 0x54129c
        pc = 0x540f6f; continue;
      case 0x540f6f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d017c) | 0) >>> 0), 32); // 540f6f: cmp eax, dword ptr [0x9d017c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f75: je 0x54129c
        pc = 0x540f7b; continue;
      case 0x540f7b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0184) | 0) >>> 0), 32); // 540f7b: cmp eax, dword ptr [0x9d0184]
        if (R.zf) { pc = 0x54129c; continue; } // 540f81: je 0x54129c
        pc = 0x540f87; continue;
      case 0x540f87:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d018c) | 0) >>> 0), 32); // 540f87: cmp eax, dword ptr [0x9d018c]
        if (R.zf) { pc = 0x54129c; continue; } // 540f8d: je 0x54129c
        pc = 0x540f93; continue;
      case 0x540f93:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0194) | 0) >>> 0), 32); // 540f93: cmp eax, dword ptr [0x9d0194]
        if (R.zf) { pc = 0x54129c; continue; } // 540f99: je 0x54129c
        pc = 0x540f9f; continue;
      case 0x540f9f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d019c) | 0) >>> 0), 32); // 540f9f: cmp eax, dword ptr [0x9d019c]
        if (R.zf) { pc = 0x54129c; continue; } // 540fa5: je 0x54129c
        pc = 0x540fab; continue;
      case 0x540fab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 540fab: cmp eax, dword ptr [0x9d01a0]
        if (R.zf) { pc = 0x54129c; continue; } // 540fb1: je 0x54129c
        pc = 0x540fb7; continue;
      case 0x540fb7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0258) | 0) >>> 0), 32); // 540fb7: cmp eax, dword ptr [0x9d0258]
        if (R.zf) { pc = 0x54129c; continue; } // 540fbd: je 0x54129c
        pc = 0x540fc3; continue;
      case 0x540fc3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0328) | 0) >>> 0), 32); // 540fc3: cmp eax, dword ptr [0x9d0328]
        if (R.zf) { pc = 0x54129c; continue; } // 540fc9: je 0x54129c
        pc = 0x540fcf; continue;
      case 0x540fcf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b0) | 0) >>> 0), 32); // 540fcf: cmp eax, dword ptr [0x9d03b0]
        if (R.zf) { pc = 0x54129c; continue; } // 540fd5: je 0x54129c
        pc = 0x540fdb; continue;
      case 0x540fdb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b8) | 0) >>> 0), 32); // 540fdb: cmp eax, dword ptr [0x9d03b8]
        if (R.zf) { pc = 0x54129c; continue; } // 540fe1: je 0x54129c
        pc = 0x540fe7; continue;
      case 0x540fe7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c0) | 0) >>> 0), 32); // 540fe7: cmp eax, dword ptr [0x9d03c0]
        if (R.zf) { pc = 0x54129c; continue; } // 540fed: je 0x54129c
        pc = 0x540ff3; continue;
      case 0x540ff3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c8) | 0) >>> 0), 32); // 540ff3: cmp eax, dword ptr [0x9d03c8]
        if (R.zf) { pc = 0x54129c; continue; } // 540ff9: je 0x54129c
        pc = 0x540fff; continue;
      case 0x540fff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d4) | 0) >>> 0), 32); // 540fff: cmp eax, dword ptr [0x9d03d4]
        if (R.zf) { pc = 0x54129c; continue; } // 541005: je 0x54129c
        pc = 0x54100b; continue;
      case 0x54100b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03dc) | 0) >>> 0), 32); // 54100b: cmp eax, dword ptr [0x9d03dc]
        if (R.zf) { pc = 0x54129c; continue; } // 541011: je 0x54129c
        pc = 0x541017; continue;
      case 0x541017:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e4) | 0) >>> 0), 32); // 541017: cmp eax, dword ptr [0x9d03e4]
        if (R.zf) { pc = 0x54129c; continue; } // 54101d: je 0x54129c
        pc = 0x541023; continue;
      case 0x541023:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ec) | 0) >>> 0), 32); // 541023: cmp eax, dword ptr [0x9d03ec]
        if (R.zf) { pc = 0x54129c; continue; } // 541029: je 0x54129c
        pc = 0x54102f; continue;
      case 0x54102f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f4) | 0) >>> 0), 32); // 54102f: cmp eax, dword ptr [0x9d03f4]
        if (R.zf) { pc = 0x54129c; continue; } // 541035: je 0x54129c
        pc = 0x54103b; continue;
      case 0x54103b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03fc) | 0) >>> 0), 32); // 54103b: cmp eax, dword ptr [0x9d03fc]
        if (R.zf) { pc = 0x54129c; continue; } // 541041: je 0x54129c
        pc = 0x541047; continue;
      case 0x541047:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0404) | 0) >>> 0), 32); // 541047: cmp eax, dword ptr [0x9d0404]
        if (R.zf) { pc = 0x54129c; continue; } // 54104d: je 0x54129c
        pc = 0x541053; continue;
      case 0x541053:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d040c) | 0) >>> 0), 32); // 541053: cmp eax, dword ptr [0x9d040c]
        if (R.zf) { pc = 0x54129c; continue; } // 541059: je 0x54129c
        pc = 0x54105f; continue;
      case 0x54105f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0414) | 0) >>> 0), 32); // 54105f: cmp eax, dword ptr [0x9d0414]
        if (R.zf) { pc = 0x54129c; continue; } // 541065: je 0x54129c
        pc = 0x54106b; continue;
      case 0x54106b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d041c) | 0) >>> 0), 32); // 54106b: cmp eax, dword ptr [0x9d041c]
        if (R.zf) { pc = 0x54129c; continue; } // 541071: je 0x54129c
        pc = 0x541077; continue;
      case 0x541077:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63c9c) | 0) >>> 0), 32); // 541077: cmp eax, dword ptr [0xb63c9c]
        if (R.zf) { pc = 0x54129c; continue; } // 54107d: je 0x54129c
        pc = 0x541083; continue;
      case 0x541083:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca0) | 0) >>> 0), 32); // 541083: cmp eax, dword ptr [0xb63ca0]
        if (R.zf) { pc = 0x54129c; continue; } // 541089: je 0x54129c
        pc = 0x54108f; continue;
      case 0x54108f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cac) | 0) >>> 0), 32); // 54108f: cmp eax, dword ptr [0xb63cac]
        if (R.zf) { pc = 0x54129c; continue; } // 541095: je 0x54129c
        pc = 0x54109b; continue;
      case 0x54109b:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd0) | 0) >>> 0), 32); // 54109b: cmp eax, dword ptr [0xb63cd0]
        if (R.zf) { pc = 0x54129c; continue; } // 5410a1: je 0x54129c
        pc = 0x5410a7; continue;
      case 0x5410a7:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb0) | 0) >>> 0), 32); // 5410a7: cmp eax, dword ptr [0xb63cb0]
        if (R.zf) { pc = 0x54129c; continue; } // 5410ad: je 0x54129c
        pc = 0x5410b3; continue;
      case 0x5410b3:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca8) | 0) >>> 0), 32); // 5410b3: cmp eax, dword ptr [0xb63ca8]
        if (R.zf) { pc = 0x54129c; continue; } // 5410b9: je 0x54129c
        pc = 0x5410bf; continue;
      case 0x5410bf:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cec) | 0) >>> 0), 32); // 5410bf: cmp eax, dword ptr [0xb63cec]
        if (R.zf) { pc = 0x54129c; continue; } // 5410c5: je 0x54129c
        pc = 0x5410cb; continue;
      case 0x5410cb:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf8) | 0) >>> 0), 32); // 5410cb: cmp eax, dword ptr [0xb63cf8]
        if (R.zf) { pc = 0x54129c; continue; } // 5410d1: je 0x54129c
        pc = 0x5410d7; continue;
      case 0x5410d7:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63d00) | 0) >>> 0), 32); // 5410d7: cmp eax, dword ptr [0xb63d00]
        if (R.zf) { pc = 0x54129c; continue; } // 5410dd: je 0x54129c
        pc = 0x5410e3; continue;
      case 0x5410e3:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ccc) | 0) >>> 0), 32); // 5410e3: cmp eax, dword ptr [0xb63ccc]
        if (R.zf) { pc = 0x54129c; continue; } // 5410e9: je 0x54129c
        pc = 0x5410ef; continue;
      case 0x5410ef:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb8) | 0) >>> 0), 32); // 5410ef: cmp eax, dword ptr [0xb63cb8]
        if (R.zf) { pc = 0x54129c; continue; } // 5410f5: je 0x54129c
        pc = 0x5410fb; continue;
      case 0x5410fb:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf4) | 0) >>> 0), 32); // 5410fb: cmp eax, dword ptr [0xb63cf4]
        if (R.zf) { pc = 0x54129c; continue; } // 541101: je 0x54129c
        pc = 0x541107; continue;
      case 0x541107:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca4) | 0) >>> 0), 32); // 541107: cmp eax, dword ptr [0xb63ca4]
        if (R.zf) { pc = 0x54129c; continue; } // 54110d: je 0x54129c
        pc = 0x541113; continue;
      case 0x541113:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a8) | 0) >>> 0), 32); // 541113: cmp eax, dword ptr [0x9d02a8]
        if (R.zf) { pc = 0x54129c; continue; } // 541119: je 0x54129c
        pc = 0x54111f; continue;
      case 0x54111f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b0) | 0) >>> 0), 32); // 54111f: cmp eax, dword ptr [0x9d02b0]
        if (R.zf) { pc = 0x54129c; continue; } // 541125: je 0x54129c
        pc = 0x54112b; continue;
      case 0x54112b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b8) | 0) >>> 0), 32); // 54112b: cmp eax, dword ptr [0x9d02b8]
        if (R.zf) { pc = 0x54129c; continue; } // 541131: je 0x54129c
        pc = 0x541137; continue;
      case 0x541137:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c0) | 0) >>> 0), 32); // 541137: cmp eax, dword ptr [0x9d02c0]
        if (R.zf) { pc = 0x54129c; continue; } // 54113d: je 0x54129c
        pc = 0x541143; continue;
      case 0x541143:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c8) | 0) >>> 0), 32); // 541143: cmp eax, dword ptr [0x9d02c8]
        if (R.zf) { pc = 0x54129c; continue; } // 541149: je 0x54129c
        pc = 0x54114f; continue;
      case 0x54114f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d0) | 0) >>> 0), 32); // 54114f: cmp eax, dword ptr [0x9d02d0]
        if (R.zf) { pc = 0x54129c; continue; } // 541155: je 0x54129c
        pc = 0x54115b; continue;
      case 0x54115b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d8) | 0) >>> 0), 32); // 54115b: cmp eax, dword ptr [0x9d02d8]
        if (R.zf) { pc = 0x54129c; continue; } // 541161: je 0x54129c
        pc = 0x541167; continue;
      case 0x541167:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e0) | 0) >>> 0), 32); // 541167: cmp eax, dword ptr [0x9d02e0]
        if (R.zf) { pc = 0x54129c; continue; } // 54116d: je 0x54129c
        pc = 0x541173; continue;
      case 0x541173:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0444) | 0) >>> 0), 32); // 541173: cmp eax, dword ptr [0x9d0444]
        if (R.zf) { pc = 0x54129c; continue; } // 541179: je 0x54129c
        pc = 0x54117f; continue;
      case 0x54117f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d044c) | 0) >>> 0), 32); // 54117f: cmp eax, dword ptr [0x9d044c]
        if (R.zf) { pc = 0x54129c; continue; } // 541185: je 0x54129c
        pc = 0x54118b; continue;
      case 0x54118b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0454) | 0) >>> 0), 32); // 54118b: cmp eax, dword ptr [0x9d0454]
        if (R.zf) { pc = 0x54129c; continue; } // 541191: je 0x54129c
        pc = 0x541197; continue;
      case 0x541197:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d045c) | 0) >>> 0), 32); // 541197: cmp eax, dword ptr [0x9d045c]
        if (R.zf) { pc = 0x54129c; continue; } // 54119d: je 0x54129c
        pc = 0x5411a3; continue;
      case 0x5411a3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0464) | 0) >>> 0), 32); // 5411a3: cmp eax, dword ptr [0x9d0464]
        if (R.zf) { pc = 0x54129c; continue; } // 5411a9: je 0x54129c
        pc = 0x5411af; continue;
      case 0x5411af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d046c) | 0) >>> 0), 32); // 5411af: cmp eax, dword ptr [0x9d046c]
        if (R.zf) { pc = 0x54129c; continue; } // 5411b5: je 0x54129c
        pc = 0x5411bb; continue;
      case 0x5411bb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0474) | 0) >>> 0), 32); // 5411bb: cmp eax, dword ptr [0x9d0474]
        if (R.zf) { pc = 0x54129c; continue; } // 5411c1: je 0x54129c
        pc = 0x5411c7; continue;
      case 0x5411c7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d047c) | 0) >>> 0), 32); // 5411c7: cmp eax, dword ptr [0x9d047c]
        if (R.zf) { pc = 0x54129c; continue; } // 5411cd: je 0x54129c
        pc = 0x5411d3; continue;
      case 0x5411d3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0484) | 0) >>> 0), 32); // 5411d3: cmp eax, dword ptr [0x9d0484]
        if (R.zf) { pc = 0x54129c; continue; } // 5411d9: je 0x54129c
        pc = 0x5411df; continue;
      case 0x5411df:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d048c) | 0) >>> 0), 32); // 5411df: cmp eax, dword ptr [0x9d048c]
        if (R.zf) { pc = 0x54129c; continue; } // 5411e5: je 0x54129c
        pc = 0x5411eb; continue;
      case 0x5411eb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0494) | 0) >>> 0), 32); // 5411eb: cmp eax, dword ptr [0x9d0494]
        if (R.zf) { pc = 0x54129c; continue; } // 5411f1: je 0x54129c
        pc = 0x5411f7; continue;
      case 0x5411f7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d049c) | 0) >>> 0), 32); // 5411f7: cmp eax, dword ptr [0x9d049c]
        if (R.zf) { pc = 0x54129c; continue; } // 5411fd: je 0x54129c
        pc = 0x541203; continue;
      case 0x541203:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a4) | 0) >>> 0), 32); // 541203: cmp eax, dword ptr [0x9d04a4]
        if (R.zf) { pc = 0x54129c; continue; } // 541209: je 0x54129c
        pc = 0x54120f; continue;
      case 0x54120f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ac) | 0) >>> 0), 32); // 54120f: cmp eax, dword ptr [0x9d04ac]
        if (R.zf) { pc = 0x54129c; continue; } // 541215: je 0x54129c
        pc = 0x54121b; continue;
      case 0x54121b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b4) | 0) >>> 0), 32); // 54121b: cmp eax, dword ptr [0x9d04b4]
        if (R.zf) { pc = 0x54129c; continue; } // 541221: je 0x54129c
        pc = 0x541223; continue;
      case 0x541223:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04bc) | 0) >>> 0), 32); // 541223: cmp eax, dword ptr [0x9d04bc]
        if (R.zf) { pc = 0x54129c; continue; } // 541229: je 0x54129c
        pc = 0x54122b; continue;
      case 0x54122b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c4) | 0) >>> 0), 32); // 54122b: cmp eax, dword ptr [0x9d04c4]
        if (R.zf) { pc = 0x54129c; continue; } // 541231: je 0x54129c
        pc = 0x541233; continue;
      case 0x541233:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04cc) | 0) >>> 0), 32); // 541233: cmp eax, dword ptr [0x9d04cc]
        if (R.zf) { pc = 0x54129c; continue; } // 541239: je 0x54129c
        pc = 0x54123b; continue;
      case 0x54123b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d4) | 0) >>> 0), 32); // 54123b: cmp eax, dword ptr [0x9d04d4]
        if (R.zf) { pc = 0x54129c; continue; } // 541241: je 0x54129c
        pc = 0x541243; continue;
      case 0x541243:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04dc) | 0) >>> 0), 32); // 541243: cmp eax, dword ptr [0x9d04dc]
        if (R.zf) { pc = 0x54129c; continue; } // 541249: je 0x54129c
        pc = 0x54124b; continue;
      case 0x54124b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e4) | 0) >>> 0), 32); // 54124b: cmp eax, dword ptr [0x9d04e4]
        if (R.zf) { pc = 0x54129c; continue; } // 541251: je 0x54129c
        pc = 0x541253; continue;
      case 0x541253:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ec) | 0) >>> 0), 32); // 541253: cmp eax, dword ptr [0x9d04ec]
        if (R.zf) { pc = 0x54129c; continue; } // 541259: je 0x54129c
        pc = 0x54125b; continue;
      case 0x54125b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f4) | 0) >>> 0), 32); // 54125b: cmp eax, dword ptr [0x9d04f4]
        if (R.zf) { pc = 0x54129c; continue; } // 541261: je 0x54129c
        pc = 0x541263; continue;
      case 0x541263:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04fc) | 0) >>> 0), 32); // 541263: cmp eax, dword ptr [0x9d04fc]
        if (R.zf) { pc = 0x54129c; continue; } // 541269: je 0x54129c
        pc = 0x54126b; continue;
      case 0x54126b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0504) | 0) >>> 0), 32); // 54126b: cmp eax, dword ptr [0x9d0504]
        if (R.zf) { pc = 0x54129c; continue; } // 541271: je 0x54129c
        pc = 0x541273; continue;
      case 0x541273:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d050c) | 0) >>> 0), 32); // 541273: cmp eax, dword ptr [0x9d050c]
        if (R.zf) { pc = 0x54129c; continue; } // 541279: je 0x54129c
        pc = 0x54127b; continue;
      case 0x54127b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0514) | 0) >>> 0), 32); // 54127b: cmp eax, dword ptr [0x9d0514]
        if (R.zf) { pc = 0x54129c; continue; } // 541281: je 0x54129c
        pc = 0x541283; continue;
      case 0x541283:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d051c) | 0) >>> 0), 32); // 541283: cmp eax, dword ptr [0x9d051c]
        if (R.zf) { pc = 0x54129c; continue; } // 541289: je 0x54129c
        pc = 0x54128b; continue;
      case 0x54128b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0524) | 0) >>> 0), 32); // 54128b: cmp eax, dword ptr [0x9d0524]
        if (R.zf) { pc = 0x54129c; continue; } // 541291: je 0x54129c
        pc = 0x541293; continue;
      case 0x541293:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 541293: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 541295: add esp, 0x200
        return R.ret(0); // 54129b: ret 
      case 0x54129c:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 54129c: mov eax, dword ptr [esp + 0x208]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5412a3: test eax, eax
        if (R.zf) { pc = 0x5412ad; continue; } // 5412a5: je 0x5412ad
        pc = 0x5412a7; continue;
      case 0x5412a7:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 5412a7: mov dword ptr [eax], 0
        pc = 0x5412ad; continue;
      case 0x5412ad:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5412ad: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9d0130) | 0) >>> 0)) | 0; // 5412af: mov edx, dword ptr [0x9d0130]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5412b5: cmp eax, edx
        if (!R.zf) { pc = 0x5412c3; continue; } // 5412b7: jne 0x5412c3
        pc = 0x5412b9; continue;
      case 0x5412b9:
        R.eax = (R.m.u32(((0x9d012c) | 0) >>> 0)) | 0; // 5412b9: mov eax, dword ptr [0x9d012c]
        pc = 0x541858; continue; // 5412be: jmp 0x541858
      case 0x5412c3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 5412c3: cmp eax, dword ptr [0x9d0134]
        if (!R.zf) { pc = 0x5412d5; continue; } // 5412c9: jne 0x5412d5
        pc = 0x5412cb; continue;
      case 0x5412cb:
        R.eax = (R.m.u32(((0x9d0120) | 0) >>> 0)) | 0; // 5412cb: mov eax, dword ptr [0x9d0120]
        pc = 0x541858; continue; // 5412d0: jmp 0x541858
      case 0x5412d5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d013c) | 0) >>> 0), 32); // 5412d5: cmp eax, dword ptr [0x9d013c]
        if (!R.zf) { pc = 0x5412e7; continue; } // 5412db: jne 0x5412e7
        pc = 0x5412dd; continue;
      case 0x5412dd:
        R.eax = (R.m.u32(((0x9d0138) | 0) >>> 0)) | 0; // 5412dd: mov eax, dword ptr [0x9d0138]
        pc = 0x541858; continue; // 5412e2: jmp 0x541858
      case 0x5412e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0144) | 0) >>> 0), 32); // 5412e7: cmp eax, dword ptr [0x9d0144]
        if (!R.zf) { pc = 0x5412f9; continue; } // 5412ed: jne 0x5412f9
        pc = 0x5412ef; continue;
      case 0x5412ef:
        R.eax = (R.m.u32(((0x9d0140) | 0) >>> 0)) | 0; // 5412ef: mov eax, dword ptr [0x9d0140]
        pc = 0x541858; continue; // 5412f4: jmp 0x541858
      case 0x5412f9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d014c) | 0) >>> 0), 32); // 5412f9: cmp eax, dword ptr [0x9d014c]
        if (!R.zf) { pc = 0x54130b; continue; } // 5412ff: jne 0x54130b
        pc = 0x541301; continue;
      case 0x541301:
        R.eax = (R.m.u32(((0x9d0148) | 0) >>> 0)) | 0; // 541301: mov eax, dword ptr [0x9d0148]
        pc = 0x541858; continue; // 541306: jmp 0x541858
      case 0x54130b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0154) | 0) >>> 0), 32); // 54130b: cmp eax, dword ptr [0x9d0154]
        if (!R.zf) { pc = 0x54131d; continue; } // 541311: jne 0x54131d
        pc = 0x541313; continue;
      case 0x541313:
        R.eax = (R.m.u32(((0x9d0150) | 0) >>> 0)) | 0; // 541313: mov eax, dword ptr [0x9d0150]
        pc = 0x541858; continue; // 541318: jmp 0x541858
      case 0x54131d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d015c) | 0) >>> 0), 32); // 54131d: cmp eax, dword ptr [0x9d015c]
        if (!R.zf) { pc = 0x54132f; continue; } // 541323: jne 0x54132f
        pc = 0x541325; continue;
      case 0x541325:
        R.eax = (R.m.u32(((0x9d0158) | 0) >>> 0)) | 0; // 541325: mov eax, dword ptr [0x9d0158]
        pc = 0x541858; continue; // 54132a: jmp 0x541858
      case 0x54132f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0164) | 0) >>> 0), 32); // 54132f: cmp eax, dword ptr [0x9d0164]
        if (!R.zf) { pc = 0x541341; continue; } // 541335: jne 0x541341
        pc = 0x541337; continue;
      case 0x541337:
        R.eax = (R.m.u32(((0x9d0160) | 0) >>> 0)) | 0; // 541337: mov eax, dword ptr [0x9d0160]
        pc = 0x541858; continue; // 54133c: jmp 0x541858
      case 0x541341:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d016c) | 0) >>> 0), 32); // 541341: cmp eax, dword ptr [0x9d016c]
        if (!R.zf) { pc = 0x541353; continue; } // 541347: jne 0x541353
        pc = 0x541349; continue;
      case 0x541349:
        R.eax = (R.m.u32(((0x9d0168) | 0) >>> 0)) | 0; // 541349: mov eax, dword ptr [0x9d0168]
        pc = 0x541858; continue; // 54134e: jmp 0x541858
      case 0x541353:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0174) | 0) >>> 0), 32); // 541353: cmp eax, dword ptr [0x9d0174]
        if (!R.zf) { pc = 0x541365; continue; } // 541359: jne 0x541365
        pc = 0x54135b; continue;
      case 0x54135b:
        R.eax = (R.m.u32(((0x9d0170) | 0) >>> 0)) | 0; // 54135b: mov eax, dword ptr [0x9d0170]
        pc = 0x541858; continue; // 541360: jmp 0x541858
      case 0x541365:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d017c) | 0) >>> 0), 32); // 541365: cmp eax, dword ptr [0x9d017c]
        if (!R.zf) { pc = 0x541377; continue; } // 54136b: jne 0x541377
        pc = 0x54136d; continue;
      case 0x54136d:
        R.eax = (R.m.u32(((0x9d0178) | 0) >>> 0)) | 0; // 54136d: mov eax, dword ptr [0x9d0178]
        pc = 0x541858; continue; // 541372: jmp 0x541858
      case 0x541377:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0184) | 0) >>> 0), 32); // 541377: cmp eax, dword ptr [0x9d0184]
        if (!R.zf) { pc = 0x541389; continue; } // 54137d: jne 0x541389
        pc = 0x54137f; continue;
      case 0x54137f:
        R.eax = (R.m.u32(((0x9d0180) | 0) >>> 0)) | 0; // 54137f: mov eax, dword ptr [0x9d0180]
        pc = 0x541858; continue; // 541384: jmp 0x541858
      case 0x541389:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d018c) | 0) >>> 0), 32); // 541389: cmp eax, dword ptr [0x9d018c]
        if (!R.zf) { pc = 0x54139b; continue; } // 54138f: jne 0x54139b
        pc = 0x541391; continue;
      case 0x541391:
        R.eax = (R.m.u32(((0x9d0188) | 0) >>> 0)) | 0; // 541391: mov eax, dword ptr [0x9d0188]
        pc = 0x541858; continue; // 541396: jmp 0x541858
      case 0x54139b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0194) | 0) >>> 0), 32); // 54139b: cmp eax, dword ptr [0x9d0194]
        if (!R.zf) { pc = 0x5413ad; continue; } // 5413a1: jne 0x5413ad
        pc = 0x5413a3; continue;
      case 0x5413a3:
        R.eax = (R.m.u32(((0x9d0190) | 0) >>> 0)) | 0; // 5413a3: mov eax, dword ptr [0x9d0190]
        pc = 0x541858; continue; // 5413a8: jmp 0x541858
      case 0x5413ad:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d019c) | 0) >>> 0), 32); // 5413ad: cmp eax, dword ptr [0x9d019c]
        if (!R.zf) { pc = 0x5413bf; continue; } // 5413b3: jne 0x5413bf
        pc = 0x5413b5; continue;
      case 0x5413b5:
        R.eax = (R.m.u32(((0x9d0198) | 0) >>> 0)) | 0; // 5413b5: mov eax, dword ptr [0x9d0198]
        pc = 0x541858; continue; // 5413ba: jmp 0x541858
      case 0x5413bf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 5413bf: cmp eax, dword ptr [0x9d01a0]
        if (!R.zf) { pc = 0x5413d1; continue; } // 5413c5: jne 0x5413d1
        pc = 0x5413c7; continue;
      case 0x5413c7:
        R.eax = (R.m.u32(((0x9d0128) | 0) >>> 0)) | 0; // 5413c7: mov eax, dword ptr [0x9d0128]
        pc = 0x541858; continue; // 5413cc: jmp 0x541858
      case 0x5413d1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0258) | 0) >>> 0), 32); // 5413d1: cmp eax, dword ptr [0x9d0258]
        if (!R.zf) { pc = 0x5413e3; continue; } // 5413d7: jne 0x5413e3
        pc = 0x5413d9; continue;
      case 0x5413d9:
        R.eax = (R.m.u32(((0x9d0254) | 0) >>> 0)) | 0; // 5413d9: mov eax, dword ptr [0x9d0254]
        pc = 0x541858; continue; // 5413de: jmp 0x541858
      case 0x5413e3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0328) | 0) >>> 0), 32); // 5413e3: cmp eax, dword ptr [0x9d0328]
        if (!R.zf) { pc = 0x5413f5; continue; } // 5413e9: jne 0x5413f5
        pc = 0x5413eb; continue;
      case 0x5413eb:
        R.eax = (R.m.u32(((0x9d02e4) | 0) >>> 0)) | 0; // 5413eb: mov eax, dword ptr [0x9d02e4]
        pc = 0x541858; continue; // 5413f0: jmp 0x541858
      case 0x5413f5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b0) | 0) >>> 0), 32); // 5413f5: cmp eax, dword ptr [0x9d03b0]
        if (!R.zf) { pc = 0x541407; continue; } // 5413fb: jne 0x541407
        pc = 0x5413fd; continue;
      case 0x5413fd:
        R.eax = (R.m.u32(((0x9d03ac) | 0) >>> 0)) | 0; // 5413fd: mov eax, dword ptr [0x9d03ac]
        pc = 0x541858; continue; // 541402: jmp 0x541858
      case 0x541407:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b8) | 0) >>> 0), 32); // 541407: cmp eax, dword ptr [0x9d03b8]
        if (!R.zf) { pc = 0x541419; continue; } // 54140d: jne 0x541419
        pc = 0x54140f; continue;
      case 0x54140f:
        R.eax = (R.m.u32(((0x9d03b4) | 0) >>> 0)) | 0; // 54140f: mov eax, dword ptr [0x9d03b4]
        pc = 0x541858; continue; // 541414: jmp 0x541858
      case 0x541419:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c0) | 0) >>> 0), 32); // 541419: cmp eax, dword ptr [0x9d03c0]
        if (!R.zf) { pc = 0x54142b; continue; } // 54141f: jne 0x54142b
        pc = 0x541421; continue;
      case 0x541421:
        R.eax = (R.m.u32(((0x9d03bc) | 0) >>> 0)) | 0; // 541421: mov eax, dword ptr [0x9d03bc]
        pc = 0x541858; continue; // 541426: jmp 0x541858
      case 0x54142b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c8) | 0) >>> 0), 32); // 54142b: cmp eax, dword ptr [0x9d03c8]
        if (!R.zf) { pc = 0x54143d; continue; } // 541431: jne 0x54143d
        pc = 0x541433; continue;
      case 0x541433:
        R.eax = (R.m.u32(((0x9d03c4) | 0) >>> 0)) | 0; // 541433: mov eax, dword ptr [0x9d03c4]
        pc = 0x541858; continue; // 541438: jmp 0x541858
      case 0x54143d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d4) | 0) >>> 0), 32); // 54143d: cmp eax, dword ptr [0x9d03d4]
        if (!R.zf) { pc = 0x54144f; continue; } // 541443: jne 0x54144f
        pc = 0x541445; continue;
      case 0x541445:
        R.eax = (R.m.u32(((0x9d0124) | 0) >>> 0)) | 0; // 541445: mov eax, dword ptr [0x9d0124]
        pc = 0x541858; continue; // 54144a: jmp 0x541858
      case 0x54144f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03dc) | 0) >>> 0), 32); // 54144f: cmp eax, dword ptr [0x9d03dc]
        if (!R.zf) { pc = 0x541461; continue; } // 541455: jne 0x541461
        pc = 0x541457; continue;
      case 0x541457:
        R.eax = (R.m.u32(((0x9d03d8) | 0) >>> 0)) | 0; // 541457: mov eax, dword ptr [0x9d03d8]
        pc = 0x541858; continue; // 54145c: jmp 0x541858
      case 0x541461:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e4) | 0) >>> 0), 32); // 541461: cmp eax, dword ptr [0x9d03e4]
        if (!R.zf) { pc = 0x541473; continue; } // 541467: jne 0x541473
        pc = 0x541469; continue;
      case 0x541469:
        R.eax = (R.m.u32(((0x9d03e0) | 0) >>> 0)) | 0; // 541469: mov eax, dword ptr [0x9d03e0]
        pc = 0x541858; continue; // 54146e: jmp 0x541858
      case 0x541473:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ec) | 0) >>> 0), 32); // 541473: cmp eax, dword ptr [0x9d03ec]
        if (!R.zf) { pc = 0x541485; continue; } // 541479: jne 0x541485
        pc = 0x54147b; continue;
      case 0x54147b:
        R.eax = (R.m.u32(((0x9d03e8) | 0) >>> 0)) | 0; // 54147b: mov eax, dword ptr [0x9d03e8]
        pc = 0x541858; continue; // 541480: jmp 0x541858
      case 0x541485:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f4) | 0) >>> 0), 32); // 541485: cmp eax, dword ptr [0x9d03f4]
        if (!R.zf) { pc = 0x541497; continue; } // 54148b: jne 0x541497
        pc = 0x54148d; continue;
      case 0x54148d:
        R.eax = (R.m.u32(((0x9d03f0) | 0) >>> 0)) | 0; // 54148d: mov eax, dword ptr [0x9d03f0]
        pc = 0x541858; continue; // 541492: jmp 0x541858
      case 0x541497:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03fc) | 0) >>> 0), 32); // 541497: cmp eax, dword ptr [0x9d03fc]
        if (!R.zf) { pc = 0x5414a9; continue; } // 54149d: jne 0x5414a9
        pc = 0x54149f; continue;
      case 0x54149f:
        R.eax = (R.m.u32(((0x9d03f8) | 0) >>> 0)) | 0; // 54149f: mov eax, dword ptr [0x9d03f8]
        pc = 0x541858; continue; // 5414a4: jmp 0x541858
      case 0x5414a9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0404) | 0) >>> 0), 32); // 5414a9: cmp eax, dword ptr [0x9d0404]
        if (!R.zf) { pc = 0x5414bb; continue; } // 5414af: jne 0x5414bb
        pc = 0x5414b1; continue;
      case 0x5414b1:
        R.eax = (R.m.u32(((0x9d0400) | 0) >>> 0)) | 0; // 5414b1: mov eax, dword ptr [0x9d0400]
        pc = 0x541858; continue; // 5414b6: jmp 0x541858
      case 0x5414bb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d040c) | 0) >>> 0), 32); // 5414bb: cmp eax, dword ptr [0x9d040c]
        if (!R.zf) { pc = 0x5414cd; continue; } // 5414c1: jne 0x5414cd
        pc = 0x5414c3; continue;
      case 0x5414c3:
        R.eax = (R.m.u32(((0x9d0408) | 0) >>> 0)) | 0; // 5414c3: mov eax, dword ptr [0x9d0408]
        pc = 0x541858; continue; // 5414c8: jmp 0x541858
      case 0x5414cd:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0414) | 0) >>> 0), 32); // 5414cd: cmp eax, dword ptr [0x9d0414]
        if (!R.zf) { pc = 0x5414df; continue; } // 5414d3: jne 0x5414df
        pc = 0x5414d5; continue;
      case 0x5414d5:
        R.eax = (R.m.u32(((0x9d0410) | 0) >>> 0)) | 0; // 5414d5: mov eax, dword ptr [0x9d0410]
        pc = 0x541858; continue; // 5414da: jmp 0x541858
      case 0x5414df:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d041c) | 0) >>> 0), 32); // 5414df: cmp eax, dword ptr [0x9d041c]
        if (!R.zf) { pc = 0x5414f1; continue; } // 5414e5: jne 0x5414f1
        pc = 0x5414e7; continue;
      case 0x5414e7:
        R.eax = (R.m.u32(((0x9d0418) | 0) >>> 0)) | 0; // 5414e7: mov eax, dword ptr [0x9d0418]
        pc = 0x541858; continue; // 5414ec: jmp 0x541858
      case 0x5414f1:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63c9c) | 0) >>> 0), 32); // 5414f1: cmp eax, dword ptr [0xb63c9c]
        if (!R.zf) { pc = 0x541503; continue; } // 5414f7: jne 0x541503
        pc = 0x5414f9; continue;
      case 0x5414f9:
        R.eax = (R.m.u32(((0xb63cdc) | 0) >>> 0)) | 0; // 5414f9: mov eax, dword ptr [0xb63cdc]
        pc = 0x541858; continue; // 5414fe: jmp 0x541858
      case 0x541503:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca0) | 0) >>> 0), 32); // 541503: cmp eax, dword ptr [0xb63ca0]
        if (!R.zf) { pc = 0x541515; continue; } // 541509: jne 0x541515
        pc = 0x54150b; continue;
      case 0x54150b:
        R.eax = (R.m.u32(((0xb63cbc) | 0) >>> 0)) | 0; // 54150b: mov eax, dword ptr [0xb63cbc]
        pc = 0x541858; continue; // 541510: jmp 0x541858
      case 0x541515:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cac) | 0) >>> 0), 32); // 541515: cmp eax, dword ptr [0xb63cac]
        if (!R.zf) { pc = 0x541527; continue; } // 54151b: jne 0x541527
        pc = 0x54151d; continue;
      case 0x54151d:
        R.eax = (R.m.u32(((0xb63ce8) | 0) >>> 0)) | 0; // 54151d: mov eax, dword ptr [0xb63ce8]
        pc = 0x541858; continue; // 541522: jmp 0x541858
      case 0x541527:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd0) | 0) >>> 0), 32); // 541527: cmp eax, dword ptr [0xb63cd0]
        if (!R.zf) { pc = 0x541539; continue; } // 54152d: jne 0x541539
        pc = 0x54152f; continue;
      case 0x54152f:
        R.eax = (R.m.u32(((0xb63cd8) | 0) >>> 0)) | 0; // 54152f: mov eax, dword ptr [0xb63cd8]
        pc = 0x541858; continue; // 541534: jmp 0x541858
      case 0x541539:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb0) | 0) >>> 0), 32); // 541539: cmp eax, dword ptr [0xb63cb0]
        if (!R.zf) { pc = 0x54154b; continue; } // 54153f: jne 0x54154b
        pc = 0x541541; continue;
      case 0x541541:
        R.eax = (R.m.u32(((0xb63cb4) | 0) >>> 0)) | 0; // 541541: mov eax, dword ptr [0xb63cb4]
        pc = 0x541858; continue; // 541546: jmp 0x541858
      case 0x54154b:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca8) | 0) >>> 0), 32); // 54154b: cmp eax, dword ptr [0xb63ca8]
        if (!R.zf) { pc = 0x54155d; continue; } // 541551: jne 0x54155d
        pc = 0x541553; continue;
      case 0x541553:
        R.eax = (R.m.u32(((0xb63cd4) | 0) >>> 0)) | 0; // 541553: mov eax, dword ptr [0xb63cd4]
        pc = 0x541858; continue; // 541558: jmp 0x541858
      case 0x54155d:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cec) | 0) >>> 0), 32); // 54155d: cmp eax, dword ptr [0xb63cec]
        if (!R.zf) { pc = 0x54156f; continue; } // 541563: jne 0x54156f
        pc = 0x541565; continue;
      case 0x541565:
        R.eax = (R.m.u32(((0xb63ce4) | 0) >>> 0)) | 0; // 541565: mov eax, dword ptr [0xb63ce4]
        pc = 0x541858; continue; // 54156a: jmp 0x541858
      case 0x54156f:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf8) | 0) >>> 0), 32); // 54156f: cmp eax, dword ptr [0xb63cf8]
        if (!R.zf) { pc = 0x541581; continue; } // 541575: jne 0x541581
        pc = 0x541577; continue;
      case 0x541577:
        R.eax = (R.m.u32(((0xb63cf0) | 0) >>> 0)) | 0; // 541577: mov eax, dword ptr [0xb63cf0]
        pc = 0x541858; continue; // 54157c: jmp 0x541858
      case 0x541581:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63d00) | 0) >>> 0), 32); // 541581: cmp eax, dword ptr [0xb63d00]
        if (!R.zf) { pc = 0x541593; continue; } // 541587: jne 0x541593
        pc = 0x541589; continue;
      case 0x541589:
        R.eax = (R.m.u32(((0xb63cc0) | 0) >>> 0)) | 0; // 541589: mov eax, dword ptr [0xb63cc0]
        pc = 0x541858; continue; // 54158e: jmp 0x541858
      case 0x541593:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ccc) | 0) >>> 0), 32); // 541593: cmp eax, dword ptr [0xb63ccc]
        if (!R.zf) { pc = 0x5415a5; continue; } // 541599: jne 0x5415a5
        pc = 0x54159b; continue;
      case 0x54159b:
        R.eax = (R.m.u32(((0xb63cc8) | 0) >>> 0)) | 0; // 54159b: mov eax, dword ptr [0xb63cc8]
        pc = 0x541858; continue; // 5415a0: jmp 0x541858
      case 0x5415a5:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb8) | 0) >>> 0), 32); // 5415a5: cmp eax, dword ptr [0xb63cb8]
        if (!R.zf) { pc = 0x5415b7; continue; } // 5415ab: jne 0x5415b7
        pc = 0x5415ad; continue;
      case 0x5415ad:
        R.eax = (R.m.u32(((0xb63ce0) | 0) >>> 0)) | 0; // 5415ad: mov eax, dword ptr [0xb63ce0]
        pc = 0x541858; continue; // 5415b2: jmp 0x541858
      case 0x5415b7:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf4) | 0) >>> 0), 32); // 5415b7: cmp eax, dword ptr [0xb63cf4]
        if (!R.zf) { pc = 0x5415c9; continue; } // 5415bd: jne 0x5415c9
        pc = 0x5415bf; continue;
      case 0x5415bf:
        R.eax = (R.m.u32(((0xb63cc4) | 0) >>> 0)) | 0; // 5415bf: mov eax, dword ptr [0xb63cc4]
        pc = 0x541858; continue; // 5415c4: jmp 0x541858
      case 0x5415c9:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ca4) | 0) >>> 0), 32); // 5415c9: cmp eax, dword ptr [0xb63ca4]
        if (!R.zf) { pc = 0x5415db; continue; } // 5415cf: jne 0x5415db
        pc = 0x5415d1; continue;
      case 0x5415d1:
        R.eax = (R.m.u32(((0xb63cfc) | 0) >>> 0)) | 0; // 5415d1: mov eax, dword ptr [0xb63cfc]
        pc = 0x541858; continue; // 5415d6: jmp 0x541858
      case 0x5415db:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a8) | 0) >>> 0), 32); // 5415db: cmp eax, dword ptr [0x9d02a8]
        if (!R.zf) { pc = 0x5415ed; continue; } // 5415e1: jne 0x5415ed
        pc = 0x5415e3; continue;
      case 0x5415e3:
        R.eax = (R.m.u32(((0x9d02a4) | 0) >>> 0)) | 0; // 5415e3: mov eax, dword ptr [0x9d02a4]
        pc = 0x541858; continue; // 5415e8: jmp 0x541858
      case 0x5415ed:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b0) | 0) >>> 0), 32); // 5415ed: cmp eax, dword ptr [0x9d02b0]
        if (!R.zf) { pc = 0x5415ff; continue; } // 5415f3: jne 0x5415ff
        pc = 0x5415f5; continue;
      case 0x5415f5:
        R.eax = (R.m.u32(((0x9d02ac) | 0) >>> 0)) | 0; // 5415f5: mov eax, dword ptr [0x9d02ac]
        pc = 0x541858; continue; // 5415fa: jmp 0x541858
      case 0x5415ff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b8) | 0) >>> 0), 32); // 5415ff: cmp eax, dword ptr [0x9d02b8]
        if (!R.zf) { pc = 0x541611; continue; } // 541605: jne 0x541611
        pc = 0x541607; continue;
      case 0x541607:
        R.eax = (R.m.u32(((0x9d02b4) | 0) >>> 0)) | 0; // 541607: mov eax, dword ptr [0x9d02b4]
        pc = 0x541858; continue; // 54160c: jmp 0x541858
      case 0x541611:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c0) | 0) >>> 0), 32); // 541611: cmp eax, dword ptr [0x9d02c0]
        if (!R.zf) { pc = 0x541623; continue; } // 541617: jne 0x541623
        pc = 0x541619; continue;
      case 0x541619:
        R.eax = (R.m.u32(((0x9d02bc) | 0) >>> 0)) | 0; // 541619: mov eax, dword ptr [0x9d02bc]
        pc = 0x541858; continue; // 54161e: jmp 0x541858
      case 0x541623:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c8) | 0) >>> 0), 32); // 541623: cmp eax, dword ptr [0x9d02c8]
        if (!R.zf) { pc = 0x541635; continue; } // 541629: jne 0x541635
        pc = 0x54162b; continue;
      case 0x54162b:
        R.eax = (R.m.u32(((0x9d02c4) | 0) >>> 0)) | 0; // 54162b: mov eax, dword ptr [0x9d02c4]
        pc = 0x541858; continue; // 541630: jmp 0x541858
      case 0x541635:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d0) | 0) >>> 0), 32); // 541635: cmp eax, dword ptr [0x9d02d0]
        if (!R.zf) { pc = 0x541647; continue; } // 54163b: jne 0x541647
        pc = 0x54163d; continue;
      case 0x54163d:
        R.eax = (R.m.u32(((0x9d02cc) | 0) >>> 0)) | 0; // 54163d: mov eax, dword ptr [0x9d02cc]
        pc = 0x541858; continue; // 541642: jmp 0x541858
      case 0x541647:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d8) | 0) >>> 0), 32); // 541647: cmp eax, dword ptr [0x9d02d8]
        if (!R.zf) { pc = 0x541659; continue; } // 54164d: jne 0x541659
        pc = 0x54164f; continue;
      case 0x54164f:
        R.eax = (R.m.u32(((0x9d02d4) | 0) >>> 0)) | 0; // 54164f: mov eax, dword ptr [0x9d02d4]
        pc = 0x541858; continue; // 541654: jmp 0x541858
      case 0x541659:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e0) | 0) >>> 0), 32); // 541659: cmp eax, dword ptr [0x9d02e0]
        if (!R.zf) { pc = 0x54166b; continue; } // 54165f: jne 0x54166b
        pc = 0x541661; continue;
      case 0x541661:
        R.eax = (R.m.u32(((0x9d02dc) | 0) >>> 0)) | 0; // 541661: mov eax, dword ptr [0x9d02dc]
        pc = 0x541858; continue; // 541666: jmp 0x541858
      case 0x54166b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0444) | 0) >>> 0), 32); // 54166b: cmp eax, dword ptr [0x9d0444]
        if (!R.zf) { pc = 0x54167d; continue; } // 541671: jne 0x54167d
        pc = 0x541673; continue;
      case 0x541673:
        R.eax = (R.m.u32(((0x9d0440) | 0) >>> 0)) | 0; // 541673: mov eax, dword ptr [0x9d0440]
        pc = 0x541858; continue; // 541678: jmp 0x541858
      case 0x54167d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d044c) | 0) >>> 0), 32); // 54167d: cmp eax, dword ptr [0x9d044c]
        if (!R.zf) { pc = 0x54168f; continue; } // 541683: jne 0x54168f
        pc = 0x541685; continue;
      case 0x541685:
        R.eax = (R.m.u32(((0x9d0448) | 0) >>> 0)) | 0; // 541685: mov eax, dword ptr [0x9d0448]
        pc = 0x541858; continue; // 54168a: jmp 0x541858
      case 0x54168f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0454) | 0) >>> 0), 32); // 54168f: cmp eax, dword ptr [0x9d0454]
        if (!R.zf) { pc = 0x5416a1; continue; } // 541695: jne 0x5416a1
        pc = 0x541697; continue;
      case 0x541697:
        R.eax = (R.m.u32(((0x9d0450) | 0) >>> 0)) | 0; // 541697: mov eax, dword ptr [0x9d0450]
        pc = 0x541858; continue; // 54169c: jmp 0x541858
      case 0x5416a1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d045c) | 0) >>> 0), 32); // 5416a1: cmp eax, dword ptr [0x9d045c]
        if (!R.zf) { pc = 0x5416b3; continue; } // 5416a7: jne 0x5416b3
        pc = 0x5416a9; continue;
      case 0x5416a9:
        R.eax = (R.m.u32(((0x9d0458) | 0) >>> 0)) | 0; // 5416a9: mov eax, dword ptr [0x9d0458]
        pc = 0x541858; continue; // 5416ae: jmp 0x541858
      case 0x5416b3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0464) | 0) >>> 0), 32); // 5416b3: cmp eax, dword ptr [0x9d0464]
        if (!R.zf) { pc = 0x5416c5; continue; } // 5416b9: jne 0x5416c5
        pc = 0x5416bb; continue;
      case 0x5416bb:
        R.eax = (R.m.u32(((0x9d0460) | 0) >>> 0)) | 0; // 5416bb: mov eax, dword ptr [0x9d0460]
        pc = 0x541858; continue; // 5416c0: jmp 0x541858
      case 0x5416c5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d046c) | 0) >>> 0), 32); // 5416c5: cmp eax, dword ptr [0x9d046c]
        if (!R.zf) { pc = 0x5416d7; continue; } // 5416cb: jne 0x5416d7
        pc = 0x5416cd; continue;
      case 0x5416cd:
        R.eax = (R.m.u32(((0x9d0468) | 0) >>> 0)) | 0; // 5416cd: mov eax, dword ptr [0x9d0468]
        pc = 0x541858; continue; // 5416d2: jmp 0x541858
      case 0x5416d7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0474) | 0) >>> 0), 32); // 5416d7: cmp eax, dword ptr [0x9d0474]
        if (!R.zf) { pc = 0x5416e9; continue; } // 5416dd: jne 0x5416e9
        pc = 0x5416df; continue;
      case 0x5416df:
        R.eax = (R.m.u32(((0x9d0470) | 0) >>> 0)) | 0; // 5416df: mov eax, dword ptr [0x9d0470]
        pc = 0x541858; continue; // 5416e4: jmp 0x541858
      case 0x5416e9:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d047c) | 0) >>> 0), 32); // 5416e9: cmp eax, dword ptr [0x9d047c]
        if (!R.zf) { pc = 0x5416fb; continue; } // 5416ef: jne 0x5416fb
        pc = 0x5416f1; continue;
      case 0x5416f1:
        R.eax = (R.m.u32(((0x9d0478) | 0) >>> 0)) | 0; // 5416f1: mov eax, dword ptr [0x9d0478]
        pc = 0x541858; continue; // 5416f6: jmp 0x541858
      case 0x5416fb:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0484) | 0) >>> 0), 32); // 5416fb: cmp eax, dword ptr [0x9d0484]
        if (!R.zf) { pc = 0x54170d; continue; } // 541701: jne 0x54170d
        pc = 0x541703; continue;
      case 0x541703:
        R.eax = (R.m.u32(((0x9d0480) | 0) >>> 0)) | 0; // 541703: mov eax, dword ptr [0x9d0480]
        pc = 0x541858; continue; // 541708: jmp 0x541858
      case 0x54170d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d048c) | 0) >>> 0), 32); // 54170d: cmp eax, dword ptr [0x9d048c]
        if (!R.zf) { pc = 0x54171f; continue; } // 541713: jne 0x54171f
        pc = 0x541715; continue;
      case 0x541715:
        R.eax = (R.m.u32(((0x9d0488) | 0) >>> 0)) | 0; // 541715: mov eax, dword ptr [0x9d0488]
        pc = 0x541858; continue; // 54171a: jmp 0x541858
      case 0x54171f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0494) | 0) >>> 0), 32); // 54171f: cmp eax, dword ptr [0x9d0494]
        if (!R.zf) { pc = 0x541731; continue; } // 541725: jne 0x541731
        pc = 0x541727; continue;
      case 0x541727:
        R.eax = (R.m.u32(((0x9d0490) | 0) >>> 0)) | 0; // 541727: mov eax, dword ptr [0x9d0490]
        pc = 0x541858; continue; // 54172c: jmp 0x541858
      case 0x541731:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d049c) | 0) >>> 0), 32); // 541731: cmp eax, dword ptr [0x9d049c]
        if (!R.zf) { pc = 0x541743; continue; } // 541737: jne 0x541743
        pc = 0x541739; continue;
      case 0x541739:
        R.eax = (R.m.u32(((0x9d0498) | 0) >>> 0)) | 0; // 541739: mov eax, dword ptr [0x9d0498]
        pc = 0x541858; continue; // 54173e: jmp 0x541858
      case 0x541743:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a4) | 0) >>> 0), 32); // 541743: cmp eax, dword ptr [0x9d04a4]
        if (!R.zf) { pc = 0x541755; continue; } // 541749: jne 0x541755
        pc = 0x54174b; continue;
      case 0x54174b:
        R.eax = (R.m.u32(((0x9d04a0) | 0) >>> 0)) | 0; // 54174b: mov eax, dword ptr [0x9d04a0]
        pc = 0x541858; continue; // 541750: jmp 0x541858
      case 0x541755:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ac) | 0) >>> 0), 32); // 541755: cmp eax, dword ptr [0x9d04ac]
        if (!R.zf) { pc = 0x541767; continue; } // 54175b: jne 0x541767
        pc = 0x54175d; continue;
      case 0x54175d:
        R.eax = (R.m.u32(((0x9d04a8) | 0) >>> 0)) | 0; // 54175d: mov eax, dword ptr [0x9d04a8]
        pc = 0x541858; continue; // 541762: jmp 0x541858
      case 0x541767:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b4) | 0) >>> 0), 32); // 541767: cmp eax, dword ptr [0x9d04b4]
        if (!R.zf) { pc = 0x541779; continue; } // 54176d: jne 0x541779
        pc = 0x54176f; continue;
      case 0x54176f:
        R.eax = (R.m.u32(((0x9d04b0) | 0) >>> 0)) | 0; // 54176f: mov eax, dword ptr [0x9d04b0]
        pc = 0x541858; continue; // 541774: jmp 0x541858
      case 0x541779:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04bc) | 0) >>> 0), 32); // 541779: cmp eax, dword ptr [0x9d04bc]
        if (!R.zf) { pc = 0x54178b; continue; } // 54177f: jne 0x54178b
        pc = 0x541781; continue;
      case 0x541781:
        R.eax = (R.m.u32(((0x9d04b8) | 0) >>> 0)) | 0; // 541781: mov eax, dword ptr [0x9d04b8]
        pc = 0x541858; continue; // 541786: jmp 0x541858
      case 0x54178b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c4) | 0) >>> 0), 32); // 54178b: cmp eax, dword ptr [0x9d04c4]
        if (!R.zf) { pc = 0x54179d; continue; } // 541791: jne 0x54179d
        pc = 0x541793; continue;
      case 0x541793:
        R.eax = (R.m.u32(((0x9d04c0) | 0) >>> 0)) | 0; // 541793: mov eax, dword ptr [0x9d04c0]
        pc = 0x541858; continue; // 541798: jmp 0x541858
      case 0x54179d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04cc) | 0) >>> 0), 32); // 54179d: cmp eax, dword ptr [0x9d04cc]
        if (!R.zf) { pc = 0x5417af; continue; } // 5417a3: jne 0x5417af
        pc = 0x5417a5; continue;
      case 0x5417a5:
        R.eax = (R.m.u32(((0x9d04c8) | 0) >>> 0)) | 0; // 5417a5: mov eax, dword ptr [0x9d04c8]
        pc = 0x541858; continue; // 5417aa: jmp 0x541858
      case 0x5417af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d4) | 0) >>> 0), 32); // 5417af: cmp eax, dword ptr [0x9d04d4]
        if (!R.zf) { pc = 0x5417c1; continue; } // 5417b5: jne 0x5417c1
        pc = 0x5417b7; continue;
      case 0x5417b7:
        R.eax = (R.m.u32(((0x9d04d0) | 0) >>> 0)) | 0; // 5417b7: mov eax, dword ptr [0x9d04d0]
        pc = 0x541858; continue; // 5417bc: jmp 0x541858
      case 0x5417c1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04dc) | 0) >>> 0), 32); // 5417c1: cmp eax, dword ptr [0x9d04dc]
        if (!R.zf) { pc = 0x5417d3; continue; } // 5417c7: jne 0x5417d3
        pc = 0x5417c9; continue;
      case 0x5417c9:
        R.eax = (R.m.u32(((0x9d04d8) | 0) >>> 0)) | 0; // 5417c9: mov eax, dword ptr [0x9d04d8]
        pc = 0x541858; continue; // 5417ce: jmp 0x541858
      case 0x5417d3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e4) | 0) >>> 0), 32); // 5417d3: cmp eax, dword ptr [0x9d04e4]
        if (!R.zf) { pc = 0x5417e2; continue; } // 5417d9: jne 0x5417e2
        pc = 0x5417db; continue;
      case 0x5417db:
        R.eax = (R.m.u32(((0x9d04e0) | 0) >>> 0)) | 0; // 5417db: mov eax, dword ptr [0x9d04e0]
        pc = 0x541858; continue; // 5417e0: jmp 0x541858
      case 0x5417e2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04ec) | 0) >>> 0), 32); // 5417e2: cmp eax, dword ptr [0x9d04ec]
        if (!R.zf) { pc = 0x5417f1; continue; } // 5417e8: jne 0x5417f1
        pc = 0x5417ea; continue;
      case 0x5417ea:
        R.eax = (R.m.u32(((0x9d04e8) | 0) >>> 0)) | 0; // 5417ea: mov eax, dword ptr [0x9d04e8]
        pc = 0x541858; continue; // 5417ef: jmp 0x541858
      case 0x5417f1:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f4) | 0) >>> 0), 32); // 5417f1: cmp eax, dword ptr [0x9d04f4]
        if (!R.zf) { pc = 0x541800; continue; } // 5417f7: jne 0x541800
        pc = 0x5417f9; continue;
      case 0x5417f9:
        R.eax = (R.m.u32(((0x9d04f0) | 0) >>> 0)) | 0; // 5417f9: mov eax, dword ptr [0x9d04f0]
        pc = 0x541858; continue; // 5417fe: jmp 0x541858
      case 0x541800:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04fc) | 0) >>> 0), 32); // 541800: cmp eax, dword ptr [0x9d04fc]
        if (!R.zf) { pc = 0x54180f; continue; } // 541806: jne 0x54180f
        pc = 0x541808; continue;
      case 0x541808:
        R.eax = (R.m.u32(((0x9d04f8) | 0) >>> 0)) | 0; // 541808: mov eax, dword ptr [0x9d04f8]
        pc = 0x541858; continue; // 54180d: jmp 0x541858
      case 0x54180f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0504) | 0) >>> 0), 32); // 54180f: cmp eax, dword ptr [0x9d0504]
        if (!R.zf) { pc = 0x54181e; continue; } // 541815: jne 0x54181e
        pc = 0x541817; continue;
      case 0x541817:
        R.eax = (R.m.u32(((0x9d0500) | 0) >>> 0)) | 0; // 541817: mov eax, dword ptr [0x9d0500]
        pc = 0x541858; continue; // 54181c: jmp 0x541858
      case 0x54181e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d050c) | 0) >>> 0), 32); // 54181e: cmp eax, dword ptr [0x9d050c]
        if (!R.zf) { pc = 0x54182d; continue; } // 541824: jne 0x54182d
        pc = 0x541826; continue;
      case 0x541826:
        R.eax = (R.m.u32(((0x9d0508) | 0) >>> 0)) | 0; // 541826: mov eax, dword ptr [0x9d0508]
        pc = 0x541858; continue; // 54182b: jmp 0x541858
      case 0x54182d:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0514) | 0) >>> 0), 32); // 54182d: cmp eax, dword ptr [0x9d0514]
        if (!R.zf) { pc = 0x54183c; continue; } // 541833: jne 0x54183c
        pc = 0x541835; continue;
      case 0x541835:
        R.eax = (R.m.u32(((0x9d0510) | 0) >>> 0)) | 0; // 541835: mov eax, dword ptr [0x9d0510]
        pc = 0x541858; continue; // 54183a: jmp 0x541858
      case 0x54183c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d051c) | 0) >>> 0), 32); // 54183c: cmp eax, dword ptr [0x9d051c]
        if (!R.zf) { pc = 0x54184b; continue; } // 541842: jne 0x54184b
        pc = 0x541844; continue;
      case 0x541844:
        R.eax = (R.m.u32(((0x9d0518) | 0) >>> 0)) | 0; // 541844: mov eax, dword ptr [0x9d0518]
        pc = 0x541858; continue; // 541849: jmp 0x541858
      case 0x54184b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0524) | 0) >>> 0), 32); // 54184b: cmp eax, dword ptr [0x9d0524]
        if (!R.zf) { pc = 0x541861; continue; } // 541851: jne 0x541861
        pc = 0x541853; continue;
      case 0x541853:
        R.eax = (R.m.u32(((0x9d0520) | 0) >>> 0)) | 0; // 541853: mov eax, dword ptr [0x9d0520]
        pc = 0x541858; continue;
      case 0x541858:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 541858: cmp eax, -1
        if (!R.cLE) { pc = 0x541e42; continue; } // 54185b: jg 0x541e42
        pc = 0x541861; continue;
      case 0x541861:
        R.m.w8(((R.ecx + 0x244) | 0) >>> 0, 0x0); // 541861: mov byte ptr [ecx + 0x244], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 541868: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54186a: add esp, 0x200
        return R.ret(0); // 541870: ret 
      case 0x541871:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 541871: mov eax, dword ptr [esp + 0x208]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 541878: test eax, eax
        if (R.zf) { pc = 0x541882; continue; } // 54187a: je 0x541882
        pc = 0x54187c; continue;
      case 0x54187c:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 54187c: mov dword ptr [eax], 1
        pc = 0x541882; continue;
      case 0x541882:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 541882: mov eax, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9d012c) | 0) >>> 0)) | 0; // 541884: mov edx, dword ptr [0x9d012c]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 54188a: cmp eax, edx
        if (!R.zf) { pc = 0x541898; continue; } // 54188c: jne 0x541898
        pc = 0x54188e; continue;
      case 0x54188e:
        R.eax = (R.m.u32(((0x9d0130) | 0) >>> 0)) | 0; // 54188e: mov eax, dword ptr [0x9d0130]
        pc = 0x541e2d; continue; // 541893: jmp 0x541e2d
      case 0x541898:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0120) | 0) >>> 0), 32); // 541898: cmp eax, dword ptr [0x9d0120]
        if (!R.zf) { pc = 0x5418aa; continue; } // 54189e: jne 0x5418aa
        pc = 0x5418a0; continue;
      case 0x5418a0:
        R.eax = (R.m.u32(((0x9d0134) | 0) >>> 0)) | 0; // 5418a0: mov eax, dword ptr [0x9d0134]
        pc = 0x541e2d; continue; // 5418a5: jmp 0x541e2d
      case 0x5418aa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0138) | 0) >>> 0), 32); // 5418aa: cmp eax, dword ptr [0x9d0138]
        if (!R.zf) { pc = 0x5418bc; continue; } // 5418b0: jne 0x5418bc
        pc = 0x5418b2; continue;
      case 0x5418b2:
        R.eax = (R.m.u32(((0x9d013c) | 0) >>> 0)) | 0; // 5418b2: mov eax, dword ptr [0x9d013c]
        pc = 0x541e2d; continue; // 5418b7: jmp 0x541e2d
      case 0x5418bc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0140) | 0) >>> 0), 32); // 5418bc: cmp eax, dword ptr [0x9d0140]
        if (!R.zf) { pc = 0x5418ce; continue; } // 5418c2: jne 0x5418ce
        pc = 0x5418c4; continue;
      case 0x5418c4:
        R.eax = (R.m.u32(((0x9d0144) | 0) >>> 0)) | 0; // 5418c4: mov eax, dword ptr [0x9d0144]
        pc = 0x541e2d; continue; // 5418c9: jmp 0x541e2d
      case 0x5418ce:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0148) | 0) >>> 0), 32); // 5418ce: cmp eax, dword ptr [0x9d0148]
        if (!R.zf) { pc = 0x5418e0; continue; } // 5418d4: jne 0x5418e0
        pc = 0x5418d6; continue;
      case 0x5418d6:
        R.eax = (R.m.u32(((0x9d014c) | 0) >>> 0)) | 0; // 5418d6: mov eax, dword ptr [0x9d014c]
        pc = 0x541e2d; continue; // 5418db: jmp 0x541e2d
      case 0x5418e0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0150) | 0) >>> 0), 32); // 5418e0: cmp eax, dword ptr [0x9d0150]
        if (!R.zf) { pc = 0x5418f2; continue; } // 5418e6: jne 0x5418f2
        pc = 0x5418e8; continue;
      case 0x5418e8:
        R.eax = (R.m.u32(((0x9d0154) | 0) >>> 0)) | 0; // 5418e8: mov eax, dword ptr [0x9d0154]
        pc = 0x541e2d; continue; // 5418ed: jmp 0x541e2d
      case 0x5418f2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0158) | 0) >>> 0), 32); // 5418f2: cmp eax, dword ptr [0x9d0158]
        if (!R.zf) { pc = 0x541904; continue; } // 5418f8: jne 0x541904
        pc = 0x5418fa; continue;
      case 0x5418fa:
        R.eax = (R.m.u32(((0x9d015c) | 0) >>> 0)) | 0; // 5418fa: mov eax, dword ptr [0x9d015c]
        pc = 0x541e2d; continue; // 5418ff: jmp 0x541e2d
      case 0x541904:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0160) | 0) >>> 0), 32); // 541904: cmp eax, dword ptr [0x9d0160]
        if (!R.zf) { pc = 0x541916; continue; } // 54190a: jne 0x541916
        pc = 0x54190c; continue;
      case 0x54190c:
        R.eax = (R.m.u32(((0x9d0164) | 0) >>> 0)) | 0; // 54190c: mov eax, dword ptr [0x9d0164]
        pc = 0x541e2d; continue; // 541911: jmp 0x541e2d
      case 0x541916:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0168) | 0) >>> 0), 32); // 541916: cmp eax, dword ptr [0x9d0168]
        if (!R.zf) { pc = 0x541928; continue; } // 54191c: jne 0x541928
        pc = 0x54191e; continue;
      case 0x54191e:
        R.eax = (R.m.u32(((0x9d016c) | 0) >>> 0)) | 0; // 54191e: mov eax, dword ptr [0x9d016c]
        pc = 0x541e2d; continue; // 541923: jmp 0x541e2d
      case 0x541928:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0170) | 0) >>> 0), 32); // 541928: cmp eax, dword ptr [0x9d0170]
        if (!R.zf) { pc = 0x54193a; continue; } // 54192e: jne 0x54193a
        pc = 0x541930; continue;
      case 0x541930:
        R.eax = (R.m.u32(((0x9d0174) | 0) >>> 0)) | 0; // 541930: mov eax, dword ptr [0x9d0174]
        pc = 0x541e2d; continue; // 541935: jmp 0x541e2d
      case 0x54193a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0178) | 0) >>> 0), 32); // 54193a: cmp eax, dword ptr [0x9d0178]
        if (!R.zf) { pc = 0x54194c; continue; } // 541940: jne 0x54194c
        pc = 0x541942; continue;
      case 0x541942:
        R.eax = (R.m.u32(((0x9d017c) | 0) >>> 0)) | 0; // 541942: mov eax, dword ptr [0x9d017c]
        pc = 0x541e2d; continue; // 541947: jmp 0x541e2d
      case 0x54194c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0180) | 0) >>> 0), 32); // 54194c: cmp eax, dword ptr [0x9d0180]
        if (!R.zf) { pc = 0x54195e; continue; } // 541952: jne 0x54195e
        pc = 0x541954; continue;
      case 0x541954:
        R.eax = (R.m.u32(((0x9d0184) | 0) >>> 0)) | 0; // 541954: mov eax, dword ptr [0x9d0184]
        pc = 0x541e2d; continue; // 541959: jmp 0x541e2d
      case 0x54195e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0188) | 0) >>> 0), 32); // 54195e: cmp eax, dword ptr [0x9d0188]
        if (!R.zf) { pc = 0x541970; continue; } // 541964: jne 0x541970
        pc = 0x541966; continue;
      case 0x541966:
        R.eax = (R.m.u32(((0x9d018c) | 0) >>> 0)) | 0; // 541966: mov eax, dword ptr [0x9d018c]
        pc = 0x541e2d; continue; // 54196b: jmp 0x541e2d
      case 0x541970:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0190) | 0) >>> 0), 32); // 541970: cmp eax, dword ptr [0x9d0190]
        if (!R.zf) { pc = 0x541982; continue; } // 541976: jne 0x541982
        pc = 0x541978; continue;
      case 0x541978:
        R.eax = (R.m.u32(((0x9d0194) | 0) >>> 0)) | 0; // 541978: mov eax, dword ptr [0x9d0194]
        pc = 0x541e2d; continue; // 54197d: jmp 0x541e2d
      case 0x541982:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0198) | 0) >>> 0), 32); // 541982: cmp eax, dword ptr [0x9d0198]
        if (!R.zf) { pc = 0x541994; continue; } // 541988: jne 0x541994
        pc = 0x54198a; continue;
      case 0x54198a:
        R.eax = (R.m.u32(((0x9d019c) | 0) >>> 0)) | 0; // 54198a: mov eax, dword ptr [0x9d019c]
        pc = 0x541e2d; continue; // 54198f: jmp 0x541e2d
      case 0x541994:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 541994: cmp eax, dword ptr [0x9d0128]
        if (!R.zf) { pc = 0x5419a6; continue; } // 54199a: jne 0x5419a6
        pc = 0x54199c; continue;
      case 0x54199c:
        R.eax = (R.m.u32(((0x9d01a0) | 0) >>> 0)) | 0; // 54199c: mov eax, dword ptr [0x9d01a0]
        pc = 0x541e2d; continue; // 5419a1: jmp 0x541e2d
      case 0x5419a6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0254) | 0) >>> 0), 32); // 5419a6: cmp eax, dword ptr [0x9d0254]
        if (!R.zf) { pc = 0x5419b8; continue; } // 5419ac: jne 0x5419b8
        pc = 0x5419ae; continue;
      case 0x5419ae:
        R.eax = (R.m.u32(((0x9d0258) | 0) >>> 0)) | 0; // 5419ae: mov eax, dword ptr [0x9d0258]
        pc = 0x541e2d; continue; // 5419b3: jmp 0x541e2d
      case 0x5419b8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e4) | 0) >>> 0), 32); // 5419b8: cmp eax, dword ptr [0x9d02e4]
        if (!R.zf) { pc = 0x5419ca; continue; } // 5419be: jne 0x5419ca
        pc = 0x5419c0; continue;
      case 0x5419c0:
        R.eax = (R.m.u32(((0x9d0328) | 0) >>> 0)) | 0; // 5419c0: mov eax, dword ptr [0x9d0328]
        pc = 0x541e2d; continue; // 5419c5: jmp 0x541e2d
      case 0x5419ca:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03ac) | 0) >>> 0), 32); // 5419ca: cmp eax, dword ptr [0x9d03ac]
        if (!R.zf) { pc = 0x5419dc; continue; } // 5419d0: jne 0x5419dc
        pc = 0x5419d2; continue;
      case 0x5419d2:
        R.eax = (R.m.u32(((0x9d03b0) | 0) >>> 0)) | 0; // 5419d2: mov eax, dword ptr [0x9d03b0]
        pc = 0x541e2d; continue; // 5419d7: jmp 0x541e2d
      case 0x5419dc:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03b4) | 0) >>> 0), 32); // 5419dc: cmp eax, dword ptr [0x9d03b4]
        if (!R.zf) { pc = 0x5419ee; continue; } // 5419e2: jne 0x5419ee
        pc = 0x5419e4; continue;
      case 0x5419e4:
        R.eax = (R.m.u32(((0x9d03b8) | 0) >>> 0)) | 0; // 5419e4: mov eax, dword ptr [0x9d03b8]
        pc = 0x541e2d; continue; // 5419e9: jmp 0x541e2d
      case 0x5419ee:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03bc) | 0) >>> 0), 32); // 5419ee: cmp eax, dword ptr [0x9d03bc]
        if (!R.zf) { pc = 0x541a00; continue; } // 5419f4: jne 0x541a00
        pc = 0x5419f6; continue;
      case 0x5419f6:
        R.eax = (R.m.u32(((0x9d03c0) | 0) >>> 0)) | 0; // 5419f6: mov eax, dword ptr [0x9d03c0]
        pc = 0x541e2d; continue; // 5419fb: jmp 0x541e2d
      case 0x541a00:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03c4) | 0) >>> 0), 32); // 541a00: cmp eax, dword ptr [0x9d03c4]
        if (!R.zf) { pc = 0x541a12; continue; } // 541a06: jne 0x541a12
        pc = 0x541a08; continue;
      case 0x541a08:
        R.eax = (R.m.u32(((0x9d03c8) | 0) >>> 0)) | 0; // 541a08: mov eax, dword ptr [0x9d03c8]
        pc = 0x541e2d; continue; // 541a0d: jmp 0x541e2d
      case 0x541a12:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 541a12: cmp eax, dword ptr [0x9d0124]
        if (!R.zf) { pc = 0x541a24; continue; } // 541a18: jne 0x541a24
        pc = 0x541a1a; continue;
      case 0x541a1a:
        R.eax = (R.m.u32(((0x9d03d4) | 0) >>> 0)) | 0; // 541a1a: mov eax, dword ptr [0x9d03d4]
        pc = 0x541e2d; continue; // 541a1f: jmp 0x541e2d
      case 0x541a24:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03d8) | 0) >>> 0), 32); // 541a24: cmp eax, dword ptr [0x9d03d8]
        if (!R.zf) { pc = 0x541a36; continue; } // 541a2a: jne 0x541a36
        pc = 0x541a2c; continue;
      case 0x541a2c:
        R.eax = (R.m.u32(((0x9d03dc) | 0) >>> 0)) | 0; // 541a2c: mov eax, dword ptr [0x9d03dc]
        pc = 0x541e2d; continue; // 541a31: jmp 0x541e2d
      case 0x541a36:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e0) | 0) >>> 0), 32); // 541a36: cmp eax, dword ptr [0x9d03e0]
        if (!R.zf) { pc = 0x541a48; continue; } // 541a3c: jne 0x541a48
        pc = 0x541a3e; continue;
      case 0x541a3e:
        R.eax = (R.m.u32(((0x9d03e4) | 0) >>> 0)) | 0; // 541a3e: mov eax, dword ptr [0x9d03e4]
        pc = 0x541e2d; continue; // 541a43: jmp 0x541e2d
      case 0x541a48:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03e8) | 0) >>> 0), 32); // 541a48: cmp eax, dword ptr [0x9d03e8]
        if (!R.zf) { pc = 0x541a5a; continue; } // 541a4e: jne 0x541a5a
        pc = 0x541a50; continue;
      case 0x541a50:
        R.eax = (R.m.u32(((0x9d03ec) | 0) >>> 0)) | 0; // 541a50: mov eax, dword ptr [0x9d03ec]
        pc = 0x541e2d; continue; // 541a55: jmp 0x541e2d
      case 0x541a5a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f0) | 0) >>> 0), 32); // 541a5a: cmp eax, dword ptr [0x9d03f0]
        if (!R.zf) { pc = 0x541a6c; continue; } // 541a60: jne 0x541a6c
        pc = 0x541a62; continue;
      case 0x541a62:
        R.eax = (R.m.u32(((0x9d03f4) | 0) >>> 0)) | 0; // 541a62: mov eax, dword ptr [0x9d03f4]
        pc = 0x541e2d; continue; // 541a67: jmp 0x541e2d
      case 0x541a6c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d03f8) | 0) >>> 0), 32); // 541a6c: cmp eax, dword ptr [0x9d03f8]
        if (!R.zf) { pc = 0x541a7e; continue; } // 541a72: jne 0x541a7e
        pc = 0x541a74; continue;
      case 0x541a74:
        R.eax = (R.m.u32(((0x9d03fc) | 0) >>> 0)) | 0; // 541a74: mov eax, dword ptr [0x9d03fc]
        pc = 0x541e2d; continue; // 541a79: jmp 0x541e2d
      case 0x541a7e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0400) | 0) >>> 0), 32); // 541a7e: cmp eax, dword ptr [0x9d0400]
        if (!R.zf) { pc = 0x541a90; continue; } // 541a84: jne 0x541a90
        pc = 0x541a86; continue;
      case 0x541a86:
        R.eax = (R.m.u32(((0x9d0404) | 0) >>> 0)) | 0; // 541a86: mov eax, dword ptr [0x9d0404]
        pc = 0x541e2d; continue; // 541a8b: jmp 0x541e2d
      case 0x541a90:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0408) | 0) >>> 0), 32); // 541a90: cmp eax, dword ptr [0x9d0408]
        if (!R.zf) { pc = 0x541aa2; continue; } // 541a96: jne 0x541aa2
        pc = 0x541a98; continue;
      case 0x541a98:
        R.eax = (R.m.u32(((0x9d040c) | 0) >>> 0)) | 0; // 541a98: mov eax, dword ptr [0x9d040c]
        pc = 0x541e2d; continue; // 541a9d: jmp 0x541e2d
      case 0x541aa2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0410) | 0) >>> 0), 32); // 541aa2: cmp eax, dword ptr [0x9d0410]
        if (!R.zf) { pc = 0x541ab4; continue; } // 541aa8: jne 0x541ab4
        pc = 0x541aaa; continue;
      case 0x541aaa:
        R.eax = (R.m.u32(((0x9d0414) | 0) >>> 0)) | 0; // 541aaa: mov eax, dword ptr [0x9d0414]
        pc = 0x541e2d; continue; // 541aaf: jmp 0x541e2d
      case 0x541ab4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0418) | 0) >>> 0), 32); // 541ab4: cmp eax, dword ptr [0x9d0418]
        if (!R.zf) { pc = 0x541ac6; continue; } // 541aba: jne 0x541ac6
        pc = 0x541abc; continue;
      case 0x541abc:
        R.eax = (R.m.u32(((0x9d041c) | 0) >>> 0)) | 0; // 541abc: mov eax, dword ptr [0x9d041c]
        pc = 0x541e2d; continue; // 541ac1: jmp 0x541e2d
      case 0x541ac6:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cdc) | 0) >>> 0), 32); // 541ac6: cmp eax, dword ptr [0xb63cdc]
        if (!R.zf) { pc = 0x541ad8; continue; } // 541acc: jne 0x541ad8
        pc = 0x541ace; continue;
      case 0x541ace:
        R.eax = (R.m.u32(((0xb63c9c) | 0) >>> 0)) | 0; // 541ace: mov eax, dword ptr [0xb63c9c]
        pc = 0x541e2d; continue; // 541ad3: jmp 0x541e2d
      case 0x541ad8:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cbc) | 0) >>> 0), 32); // 541ad8: cmp eax, dword ptr [0xb63cbc]
        if (!R.zf) { pc = 0x541aea; continue; } // 541ade: jne 0x541aea
        pc = 0x541ae0; continue;
      case 0x541ae0:
        R.eax = (R.m.u32(((0xb63ca0) | 0) >>> 0)) | 0; // 541ae0: mov eax, dword ptr [0xb63ca0]
        pc = 0x541e2d; continue; // 541ae5: jmp 0x541e2d
      case 0x541aea:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce8) | 0) >>> 0), 32); // 541aea: cmp eax, dword ptr [0xb63ce8]
        if (!R.zf) { pc = 0x541afc; continue; } // 541af0: jne 0x541afc
        pc = 0x541af2; continue;
      case 0x541af2:
        R.eax = (R.m.u32(((0xb63cac) | 0) >>> 0)) | 0; // 541af2: mov eax, dword ptr [0xb63cac]
        pc = 0x541e2d; continue; // 541af7: jmp 0x541e2d
      case 0x541afc:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd8) | 0) >>> 0), 32); // 541afc: cmp eax, dword ptr [0xb63cd8]
        if (!R.zf) { pc = 0x541b0e; continue; } // 541b02: jne 0x541b0e
        pc = 0x541b04; continue;
      case 0x541b04:
        R.eax = (R.m.u32(((0xb63cd0) | 0) >>> 0)) | 0; // 541b04: mov eax, dword ptr [0xb63cd0]
        pc = 0x541e2d; continue; // 541b09: jmp 0x541e2d
      case 0x541b0e:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cb4) | 0) >>> 0), 32); // 541b0e: cmp eax, dword ptr [0xb63cb4]
        if (!R.zf) { pc = 0x541b20; continue; } // 541b14: jne 0x541b20
        pc = 0x541b16; continue;
      case 0x541b16:
        R.eax = (R.m.u32(((0xb63cb0) | 0) >>> 0)) | 0; // 541b16: mov eax, dword ptr [0xb63cb0]
        pc = 0x541e2d; continue; // 541b1b: jmp 0x541e2d
      case 0x541b20:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cd4) | 0) >>> 0), 32); // 541b20: cmp eax, dword ptr [0xb63cd4]
        if (!R.zf) { pc = 0x541b32; continue; } // 541b26: jne 0x541b32
        pc = 0x541b28; continue;
      case 0x541b28:
        R.eax = (R.m.u32(((0xb63ca8) | 0) >>> 0)) | 0; // 541b28: mov eax, dword ptr [0xb63ca8]
        pc = 0x541e2d; continue; // 541b2d: jmp 0x541e2d
      case 0x541b32:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce4) | 0) >>> 0), 32); // 541b32: cmp eax, dword ptr [0xb63ce4]
        if (!R.zf) { pc = 0x541b44; continue; } // 541b38: jne 0x541b44
        pc = 0x541b3a; continue;
      case 0x541b3a:
        R.eax = (R.m.u32(((0xb63cec) | 0) >>> 0)) | 0; // 541b3a: mov eax, dword ptr [0xb63cec]
        pc = 0x541e2d; continue; // 541b3f: jmp 0x541e2d
      case 0x541b44:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cf0) | 0) >>> 0), 32); // 541b44: cmp eax, dword ptr [0xb63cf0]
        if (!R.zf) { pc = 0x541b56; continue; } // 541b4a: jne 0x541b56
        pc = 0x541b4c; continue;
      case 0x541b4c:
        R.eax = (R.m.u32(((0xb63cf8) | 0) >>> 0)) | 0; // 541b4c: mov eax, dword ptr [0xb63cf8]
        pc = 0x541e2d; continue; // 541b51: jmp 0x541e2d
      case 0x541b56:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc0) | 0) >>> 0), 32); // 541b56: cmp eax, dword ptr [0xb63cc0]
        if (!R.zf) { pc = 0x541b68; continue; } // 541b5c: jne 0x541b68
        pc = 0x541b5e; continue;
      case 0x541b5e:
        R.eax = (R.m.u32(((0xb63d00) | 0) >>> 0)) | 0; // 541b5e: mov eax, dword ptr [0xb63d00]
        pc = 0x541e2d; continue; // 541b63: jmp 0x541e2d
      case 0x541b68:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc8) | 0) >>> 0), 32); // 541b68: cmp eax, dword ptr [0xb63cc8]
        if (!R.zf) { pc = 0x541b7a; continue; } // 541b6e: jne 0x541b7a
        pc = 0x541b70; continue;
      case 0x541b70:
        R.eax = (R.m.u32(((0xb63ccc) | 0) >>> 0)) | 0; // 541b70: mov eax, dword ptr [0xb63ccc]
        pc = 0x541e2d; continue; // 541b75: jmp 0x541e2d
      case 0x541b7a:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63ce0) | 0) >>> 0), 32); // 541b7a: cmp eax, dword ptr [0xb63ce0]
        if (!R.zf) { pc = 0x541b8c; continue; } // 541b80: jne 0x541b8c
        pc = 0x541b82; continue;
      case 0x541b82:
        R.eax = (R.m.u32(((0xb63cb8) | 0) >>> 0)) | 0; // 541b82: mov eax, dword ptr [0xb63cb8]
        pc = 0x541e2d; continue; // 541b87: jmp 0x541e2d
      case 0x541b8c:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cc4) | 0) >>> 0), 32); // 541b8c: cmp eax, dword ptr [0xb63cc4]
        if (!R.zf) { pc = 0x541b9e; continue; } // 541b92: jne 0x541b9e
        pc = 0x541b94; continue;
      case 0x541b94:
        R.eax = (R.m.u32(((0xb63cf4) | 0) >>> 0)) | 0; // 541b94: mov eax, dword ptr [0xb63cf4]
        pc = 0x541e2d; continue; // 541b99: jmp 0x541e2d
      case 0x541b9e:
        R.sub((R.eax >>> 0), R.m.u32(((0xb63cfc) | 0) >>> 0), 32); // 541b9e: cmp eax, dword ptr [0xb63cfc]
        if (!R.zf) { pc = 0x541bb0; continue; } // 541ba4: jne 0x541bb0
        pc = 0x541ba6; continue;
      case 0x541ba6:
        R.eax = (R.m.u32(((0xb63ca4) | 0) >>> 0)) | 0; // 541ba6: mov eax, dword ptr [0xb63ca4]
        pc = 0x541e2d; continue; // 541bab: jmp 0x541e2d
      case 0x541bb0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02a4) | 0) >>> 0), 32); // 541bb0: cmp eax, dword ptr [0x9d02a4]
        if (!R.zf) { pc = 0x541bc2; continue; } // 541bb6: jne 0x541bc2
        pc = 0x541bb8; continue;
      case 0x541bb8:
        R.eax = (R.m.u32(((0x9d02a8) | 0) >>> 0)) | 0; // 541bb8: mov eax, dword ptr [0x9d02a8]
        pc = 0x541e2d; continue; // 541bbd: jmp 0x541e2d
      case 0x541bc2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02ac) | 0) >>> 0), 32); // 541bc2: cmp eax, dword ptr [0x9d02ac]
        if (!R.zf) { pc = 0x541bd4; continue; } // 541bc8: jne 0x541bd4
        pc = 0x541bca; continue;
      case 0x541bca:
        R.eax = (R.m.u32(((0x9d02b0) | 0) >>> 0)) | 0; // 541bca: mov eax, dword ptr [0x9d02b0]
        pc = 0x541e2d; continue; // 541bcf: jmp 0x541e2d
      case 0x541bd4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02b4) | 0) >>> 0), 32); // 541bd4: cmp eax, dword ptr [0x9d02b4]
        if (!R.zf) { pc = 0x541be6; continue; } // 541bda: jne 0x541be6
        pc = 0x541bdc; continue;
      case 0x541bdc:
        R.eax = (R.m.u32(((0x9d02b8) | 0) >>> 0)) | 0; // 541bdc: mov eax, dword ptr [0x9d02b8]
        pc = 0x541e2d; continue; // 541be1: jmp 0x541e2d
      case 0x541be6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02bc) | 0) >>> 0), 32); // 541be6: cmp eax, dword ptr [0x9d02bc]
        if (!R.zf) { pc = 0x541bf8; continue; } // 541bec: jne 0x541bf8
        pc = 0x541bee; continue;
      case 0x541bee:
        R.eax = (R.m.u32(((0x9d02c0) | 0) >>> 0)) | 0; // 541bee: mov eax, dword ptr [0x9d02c0]
        pc = 0x541e2d; continue; // 541bf3: jmp 0x541e2d
      case 0x541bf8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02c4) | 0) >>> 0), 32); // 541bf8: cmp eax, dword ptr [0x9d02c4]
        if (!R.zf) { pc = 0x541c0a; continue; } // 541bfe: jne 0x541c0a
        pc = 0x541c00; continue;
      case 0x541c00:
        R.eax = (R.m.u32(((0x9d02c8) | 0) >>> 0)) | 0; // 541c00: mov eax, dword ptr [0x9d02c8]
        pc = 0x541e2d; continue; // 541c05: jmp 0x541e2d
      case 0x541c0a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02cc) | 0) >>> 0), 32); // 541c0a: cmp eax, dword ptr [0x9d02cc]
        if (!R.zf) { pc = 0x541c1c; continue; } // 541c10: jne 0x541c1c
        pc = 0x541c12; continue;
      case 0x541c12:
        R.eax = (R.m.u32(((0x9d02d0) | 0) >>> 0)) | 0; // 541c12: mov eax, dword ptr [0x9d02d0]
        pc = 0x541e2d; continue; // 541c17: jmp 0x541e2d
      case 0x541c1c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02d4) | 0) >>> 0), 32); // 541c1c: cmp eax, dword ptr [0x9d02d4]
        if (!R.zf) { pc = 0x541c2e; continue; } // 541c22: jne 0x541c2e
        pc = 0x541c24; continue;
      case 0x541c24:
        R.eax = (R.m.u32(((0x9d02d8) | 0) >>> 0)) | 0; // 541c24: mov eax, dword ptr [0x9d02d8]
        pc = 0x541e2d; continue; // 541c29: jmp 0x541e2d
      case 0x541c2e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02dc) | 0) >>> 0), 32); // 541c2e: cmp eax, dword ptr [0x9d02dc]
        if (!R.zf) { pc = 0x541c40; continue; } // 541c34: jne 0x541c40
        pc = 0x541c36; continue;
      case 0x541c36:
        R.eax = (R.m.u32(((0x9d02e0) | 0) >>> 0)) | 0; // 541c36: mov eax, dword ptr [0x9d02e0]
        pc = 0x541e2d; continue; // 541c3b: jmp 0x541e2d
      case 0x541c40:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0440) | 0) >>> 0), 32); // 541c40: cmp eax, dword ptr [0x9d0440]
        if (!R.zf) { pc = 0x541c52; continue; } // 541c46: jne 0x541c52
        pc = 0x541c48; continue;
      case 0x541c48:
        R.eax = (R.m.u32(((0x9d0444) | 0) >>> 0)) | 0; // 541c48: mov eax, dword ptr [0x9d0444]
        pc = 0x541e2d; continue; // 541c4d: jmp 0x541e2d
      case 0x541c52:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0448) | 0) >>> 0), 32); // 541c52: cmp eax, dword ptr [0x9d0448]
        if (!R.zf) { pc = 0x541c64; continue; } // 541c58: jne 0x541c64
        pc = 0x541c5a; continue;
      case 0x541c5a:
        R.eax = (R.m.u32(((0x9d044c) | 0) >>> 0)) | 0; // 541c5a: mov eax, dword ptr [0x9d044c]
        pc = 0x541e2d; continue; // 541c5f: jmp 0x541e2d
      case 0x541c64:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0450) | 0) >>> 0), 32); // 541c64: cmp eax, dword ptr [0x9d0450]
        if (!R.zf) { pc = 0x541c76; continue; } // 541c6a: jne 0x541c76
        pc = 0x541c6c; continue;
      case 0x541c6c:
        R.eax = (R.m.u32(((0x9d0454) | 0) >>> 0)) | 0; // 541c6c: mov eax, dword ptr [0x9d0454]
        pc = 0x541e2d; continue; // 541c71: jmp 0x541e2d
      case 0x541c76:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0458) | 0) >>> 0), 32); // 541c76: cmp eax, dword ptr [0x9d0458]
        if (!R.zf) { pc = 0x541c88; continue; } // 541c7c: jne 0x541c88
        pc = 0x541c7e; continue;
      case 0x541c7e:
        R.eax = (R.m.u32(((0x9d045c) | 0) >>> 0)) | 0; // 541c7e: mov eax, dword ptr [0x9d045c]
        pc = 0x541e2d; continue; // 541c83: jmp 0x541e2d
      case 0x541c88:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0460) | 0) >>> 0), 32); // 541c88: cmp eax, dword ptr [0x9d0460]
        if (!R.zf) { pc = 0x541c9a; continue; } // 541c8e: jne 0x541c9a
        pc = 0x541c90; continue;
      case 0x541c90:
        R.eax = (R.m.u32(((0x9d0464) | 0) >>> 0)) | 0; // 541c90: mov eax, dword ptr [0x9d0464]
        pc = 0x541e2d; continue; // 541c95: jmp 0x541e2d
      case 0x541c9a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0468) | 0) >>> 0), 32); // 541c9a: cmp eax, dword ptr [0x9d0468]
        if (!R.zf) { pc = 0x541cac; continue; } // 541ca0: jne 0x541cac
        pc = 0x541ca2; continue;
      case 0x541ca2:
        R.eax = (R.m.u32(((0x9d046c) | 0) >>> 0)) | 0; // 541ca2: mov eax, dword ptr [0x9d046c]
        pc = 0x541e2d; continue; // 541ca7: jmp 0x541e2d
      case 0x541cac:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0470) | 0) >>> 0), 32); // 541cac: cmp eax, dword ptr [0x9d0470]
        if (!R.zf) { pc = 0x541cbe; continue; } // 541cb2: jne 0x541cbe
        pc = 0x541cb4; continue;
      case 0x541cb4:
        R.eax = (R.m.u32(((0x9d0474) | 0) >>> 0)) | 0; // 541cb4: mov eax, dword ptr [0x9d0474]
        pc = 0x541e2d; continue; // 541cb9: jmp 0x541e2d
      case 0x541cbe:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0478) | 0) >>> 0), 32); // 541cbe: cmp eax, dword ptr [0x9d0478]
        if (!R.zf) { pc = 0x541cd0; continue; } // 541cc4: jne 0x541cd0
        pc = 0x541cc6; continue;
      case 0x541cc6:
        R.eax = (R.m.u32(((0x9d047c) | 0) >>> 0)) | 0; // 541cc6: mov eax, dword ptr [0x9d047c]
        pc = 0x541e2d; continue; // 541ccb: jmp 0x541e2d
      case 0x541cd0:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0480) | 0) >>> 0), 32); // 541cd0: cmp eax, dword ptr [0x9d0480]
        if (!R.zf) { pc = 0x541ce2; continue; } // 541cd6: jne 0x541ce2
        pc = 0x541cd8; continue;
      case 0x541cd8:
        R.eax = (R.m.u32(((0x9d0484) | 0) >>> 0)) | 0; // 541cd8: mov eax, dword ptr [0x9d0484]
        pc = 0x541e2d; continue; // 541cdd: jmp 0x541e2d
      case 0x541ce2:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0488) | 0) >>> 0), 32); // 541ce2: cmp eax, dword ptr [0x9d0488]
        if (!R.zf) { pc = 0x541cf4; continue; } // 541ce8: jne 0x541cf4
        pc = 0x541cea; continue;
      case 0x541cea:
        R.eax = (R.m.u32(((0x9d048c) | 0) >>> 0)) | 0; // 541cea: mov eax, dword ptr [0x9d048c]
        pc = 0x541e2d; continue; // 541cef: jmp 0x541e2d
      case 0x541cf4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0490) | 0) >>> 0), 32); // 541cf4: cmp eax, dword ptr [0x9d0490]
        if (!R.zf) { pc = 0x541d06; continue; } // 541cfa: jne 0x541d06
        pc = 0x541cfc; continue;
      case 0x541cfc:
        R.eax = (R.m.u32(((0x9d0494) | 0) >>> 0)) | 0; // 541cfc: mov eax, dword ptr [0x9d0494]
        pc = 0x541e2d; continue; // 541d01: jmp 0x541e2d
      case 0x541d06:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0498) | 0) >>> 0), 32); // 541d06: cmp eax, dword ptr [0x9d0498]
        if (!R.zf) { pc = 0x541d18; continue; } // 541d0c: jne 0x541d18
        pc = 0x541d0e; continue;
      case 0x541d0e:
        R.eax = (R.m.u32(((0x9d049c) | 0) >>> 0)) | 0; // 541d0e: mov eax, dword ptr [0x9d049c]
        pc = 0x541e2d; continue; // 541d13: jmp 0x541e2d
      case 0x541d18:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a0) | 0) >>> 0), 32); // 541d18: cmp eax, dword ptr [0x9d04a0]
        if (!R.zf) { pc = 0x541d2a; continue; } // 541d1e: jne 0x541d2a
        pc = 0x541d20; continue;
      case 0x541d20:
        R.eax = (R.m.u32(((0x9d04a4) | 0) >>> 0)) | 0; // 541d20: mov eax, dword ptr [0x9d04a4]
        pc = 0x541e2d; continue; // 541d25: jmp 0x541e2d
      case 0x541d2a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04a8) | 0) >>> 0), 32); // 541d2a: cmp eax, dword ptr [0x9d04a8]
        if (!R.zf) { pc = 0x541d3c; continue; } // 541d30: jne 0x541d3c
        pc = 0x541d32; continue;
      case 0x541d32:
        R.eax = (R.m.u32(((0x9d04ac) | 0) >>> 0)) | 0; // 541d32: mov eax, dword ptr [0x9d04ac]
        pc = 0x541e2d; continue; // 541d37: jmp 0x541e2d
      case 0x541d3c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b0) | 0) >>> 0), 32); // 541d3c: cmp eax, dword ptr [0x9d04b0]
        if (!R.zf) { pc = 0x541d4e; continue; } // 541d42: jne 0x541d4e
        pc = 0x541d44; continue;
      case 0x541d44:
        R.eax = (R.m.u32(((0x9d04b4) | 0) >>> 0)) | 0; // 541d44: mov eax, dword ptr [0x9d04b4]
        pc = 0x541e2d; continue; // 541d49: jmp 0x541e2d
      case 0x541d4e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04b8) | 0) >>> 0), 32); // 541d4e: cmp eax, dword ptr [0x9d04b8]
        if (!R.zf) { pc = 0x541d60; continue; } // 541d54: jne 0x541d60
        pc = 0x541d56; continue;
      case 0x541d56:
        R.eax = (R.m.u32(((0x9d04bc) | 0) >>> 0)) | 0; // 541d56: mov eax, dword ptr [0x9d04bc]
        pc = 0x541e2d; continue; // 541d5b: jmp 0x541e2d
      case 0x541d60:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c0) | 0) >>> 0), 32); // 541d60: cmp eax, dword ptr [0x9d04c0]
        if (!R.zf) { pc = 0x541d72; continue; } // 541d66: jne 0x541d72
        pc = 0x541d68; continue;
      case 0x541d68:
        R.eax = (R.m.u32(((0x9d04c4) | 0) >>> 0)) | 0; // 541d68: mov eax, dword ptr [0x9d04c4]
        pc = 0x541e2d; continue; // 541d6d: jmp 0x541e2d
      case 0x541d72:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04c8) | 0) >>> 0), 32); // 541d72: cmp eax, dword ptr [0x9d04c8]
        if (!R.zf) { pc = 0x541d84; continue; } // 541d78: jne 0x541d84
        pc = 0x541d7a; continue;
      case 0x541d7a:
        R.eax = (R.m.u32(((0x9d04cc) | 0) >>> 0)) | 0; // 541d7a: mov eax, dword ptr [0x9d04cc]
        pc = 0x541e2d; continue; // 541d7f: jmp 0x541e2d
      case 0x541d84:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d0) | 0) >>> 0), 32); // 541d84: cmp eax, dword ptr [0x9d04d0]
        if (!R.zf) { pc = 0x541d96; continue; } // 541d8a: jne 0x541d96
        pc = 0x541d8c; continue;
      case 0x541d8c:
        R.eax = (R.m.u32(((0x9d04d4) | 0) >>> 0)) | 0; // 541d8c: mov eax, dword ptr [0x9d04d4]
        pc = 0x541e2d; continue; // 541d91: jmp 0x541e2d
      case 0x541d96:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04d8) | 0) >>> 0), 32); // 541d96: cmp eax, dword ptr [0x9d04d8]
        if (!R.zf) { pc = 0x541da8; continue; } // 541d9c: jne 0x541da8
        pc = 0x541d9e; continue;
      case 0x541d9e:
        R.eax = (R.m.u32(((0x9d04dc) | 0) >>> 0)) | 0; // 541d9e: mov eax, dword ptr [0x9d04dc]
        pc = 0x541e2d; continue; // 541da3: jmp 0x541e2d
      case 0x541da8:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e0) | 0) >>> 0), 32); // 541da8: cmp eax, dword ptr [0x9d04e0]
        if (!R.zf) { pc = 0x541db7; continue; } // 541dae: jne 0x541db7
        pc = 0x541db0; continue;
      case 0x541db0:
        R.eax = (R.m.u32(((0x9d04e4) | 0) >>> 0)) | 0; // 541db0: mov eax, dword ptr [0x9d04e4]
        pc = 0x541e2d; continue; // 541db5: jmp 0x541e2d
      case 0x541db7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04e8) | 0) >>> 0), 32); // 541db7: cmp eax, dword ptr [0x9d04e8]
        if (!R.zf) { pc = 0x541dc6; continue; } // 541dbd: jne 0x541dc6
        pc = 0x541dbf; continue;
      case 0x541dbf:
        R.eax = (R.m.u32(((0x9d04ec) | 0) >>> 0)) | 0; // 541dbf: mov eax, dword ptr [0x9d04ec]
        pc = 0x541e2d; continue; // 541dc4: jmp 0x541e2d
      case 0x541dc6:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f0) | 0) >>> 0), 32); // 541dc6: cmp eax, dword ptr [0x9d04f0]
        if (!R.zf) { pc = 0x541dd5; continue; } // 541dcc: jne 0x541dd5
        pc = 0x541dce; continue;
      case 0x541dce:
        R.eax = (R.m.u32(((0x9d04f4) | 0) >>> 0)) | 0; // 541dce: mov eax, dword ptr [0x9d04f4]
        pc = 0x541e2d; continue; // 541dd3: jmp 0x541e2d
      case 0x541dd5:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d04f8) | 0) >>> 0), 32); // 541dd5: cmp eax, dword ptr [0x9d04f8]
        if (!R.zf) { pc = 0x541de4; continue; } // 541ddb: jne 0x541de4
        pc = 0x541ddd; continue;
      case 0x541ddd:
        R.eax = (R.m.u32(((0x9d04fc) | 0) >>> 0)) | 0; // 541ddd: mov eax, dword ptr [0x9d04fc]
        pc = 0x541e2d; continue; // 541de2: jmp 0x541e2d
      case 0x541de4:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0500) | 0) >>> 0), 32); // 541de4: cmp eax, dword ptr [0x9d0500]
        if (!R.zf) { pc = 0x541df3; continue; } // 541dea: jne 0x541df3
        pc = 0x541dec; continue;
      case 0x541dec:
        R.eax = (R.m.u32(((0x9d0504) | 0) >>> 0)) | 0; // 541dec: mov eax, dword ptr [0x9d0504]
        pc = 0x541e2d; continue; // 541df1: jmp 0x541e2d
      case 0x541df3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0508) | 0) >>> 0), 32); // 541df3: cmp eax, dword ptr [0x9d0508]
        if (!R.zf) { pc = 0x541e02; continue; } // 541df9: jne 0x541e02
        pc = 0x541dfb; continue;
      case 0x541dfb:
        R.eax = (R.m.u32(((0x9d050c) | 0) >>> 0)) | 0; // 541dfb: mov eax, dword ptr [0x9d050c]
        pc = 0x541e2d; continue; // 541e00: jmp 0x541e2d
      case 0x541e02:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0510) | 0) >>> 0), 32); // 541e02: cmp eax, dword ptr [0x9d0510]
        if (!R.zf) { pc = 0x541e11; continue; } // 541e08: jne 0x541e11
        pc = 0x541e0a; continue;
      case 0x541e0a:
        R.eax = (R.m.u32(((0x9d0514) | 0) >>> 0)) | 0; // 541e0a: mov eax, dword ptr [0x9d0514]
        pc = 0x541e2d; continue; // 541e0f: jmp 0x541e2d
      case 0x541e11:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0518) | 0) >>> 0), 32); // 541e11: cmp eax, dword ptr [0x9d0518]
        if (!R.zf) { pc = 0x541e20; continue; } // 541e17: jne 0x541e20
        pc = 0x541e19; continue;
      case 0x541e19:
        R.eax = (R.m.u32(((0x9d051c) | 0) >>> 0)) | 0; // 541e19: mov eax, dword ptr [0x9d051c]
        pc = 0x541e2d; continue; // 541e1e: jmp 0x541e2d
      case 0x541e20:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0520) | 0) >>> 0), 32); // 541e20: cmp eax, dword ptr [0x9d0520]
        if (!R.zf) { pc = 0x541e32; continue; } // 541e26: jne 0x541e32
        pc = 0x541e28; continue;
      case 0x541e28:
        R.eax = (R.m.u32(((0x9d0524) | 0) >>> 0)) | 0; // 541e28: mov eax, dword ptr [0x9d0524]
        pc = 0x541e2d; continue;
      case 0x541e2d:
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 541e2d: cmp eax, -1
        if (!R.zf) { pc = 0x541e42; continue; } // 541e30: jne 0x541e42
        pc = 0x541e32; continue;
      case 0x541e32:
        R.m.w8(((R.ecx + 0x244) | 0) >>> 0, 0x0); // 541e32: mov byte ptr [ecx + 0x244], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 541e39: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 541e3b: add esp, 0x200
        return R.ret(0); // 541e41: ret 
      case 0x541e42:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 541e42: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 541e48: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 541e4b: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 541e4e: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 541e50: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 541e52: lea eax, [edx + ecx*4]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 541e55: add esp, 0x200
        return R.ret(0); // 541e5b: ret 
      default: throw new Error(`f_540a50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
