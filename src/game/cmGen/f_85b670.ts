// 0x85b670 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5409b0=1, 5e8290=5, 66f4e0=0, 85ba40=0t, 85dfc0=285t, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85b670(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85b670;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85b670:
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 85b670: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 85b676: push ebx
        R.push((R.ebp >>> 0)); // 85b677: push ebp
        R.push((R.esi >>> 0)); // 85b678: push esi
        R.push((R.edi >>> 0)); // 85b679: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 85b67a: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 85b67c: mov dword ptr [esp + 0x10], edi
        pc = 0x85b680; continue;
      case 0x85b680:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85b680: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85b684: push eax
        R.push(0xc8); // 85b685: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 85b68a: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b690: test eax, eax
        if (R.zf) { pc = 0x85b71a; continue; } // 85b692: je 0x85b71a
        pc = 0x85b698; continue;
      case 0x85b698:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85b698: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 85b69c: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85b69e: test al, al
        if (R.zf) { pc = 0x85b71a; continue; } // 85b6a0: je 0x85b71a
        pc = 0x85b6a2; continue;
      case 0x85b6a2:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 85b6a2: lea esi, [esp + 0x14]
        pc = 0x85b6a6; continue;
      case 0x85b6a6:
        R.push((R.esi >>> 0)); // 85b6a6: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 85b6a7: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 85b6ad: cmp eax, 5
        if (!R.zf) { pc = 0x85b708; continue; } // 85b6b0: jne 0x85b708
        pc = 0x85b6b2; continue;
      case 0x85b6b2:
        R.push(0x65); // 85b6b2: push 0x65
        R.push(0x78); // 85b6b4: push 0x78
        R.push(0x65); // 85b6b6: push 0x65
        R.push(0x2e); // 85b6b8: push 0x2e
        R.push(0x32); // 85b6ba: push 0x32
        R.push(0x30); // 85b6bc: push 0x30
        R.push(0x31); // 85b6be: push 0x31
        R.push(0x30); // 85b6c0: push 0x30
        R.push(0x6d); // 85b6c2: push 0x6d
        R.push(0x63); // 85b6c4: push 0x63
        R.push((R.esi >>> 0)); // 85b6c6: push esi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 85b6c7: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 85b6ce: push 0x987e00
        R.push((R.ecx >>> 0)); // 85b6d3: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85b6d4: call 0x944c9f
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 85b6d9: xor ebp, ebp
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 85b6db: lea edx, [esp + 0x3a4]
        R.push((R.ebp >>> 0)); // 85b6e2: push ebp
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 85b6e3: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 85b6ea: push edx
        R.push((R.eax >>> 0)); // 85b6eb: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 85b6ec: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 85b6f1: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b6f4: test eax, eax
        if (R.zf) { pc = 0x85b760; continue; } // 85b6f6: je 0x85b760
        pc = 0x85b6f8; continue;
      case 0x85b6f8:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 85b6f8: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 85b6ff: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 85b700: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b705: add esp, 4
        pc = 0x85b708; continue;
      case 0x85b708:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 85b708: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 85b70b: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85b70e: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 85b712: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 85b716: test al, al
        if (!R.zf) { pc = 0x85b6a6; continue; } // 85b718: jne 0x85b6a6
        pc = 0x85b71a; continue;
      case 0x85b71a:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 85b71a: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 85b721: push 0x987df4
        R.push((R.eax >>> 0)); // 85b726: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 85b727: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85b72c: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 85b72f: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 85b736: push 0x987dc4
        R.push((R.ecx >>> 0)); // 85b73b: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 85b73c: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 85b741: lea edx, [esp + 0xe4]
        R.push(0x1); // 85b748: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 85b74a: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 85b751: push edx
        R.push((R.eax >>> 0)); // 85b752: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 85b753: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85b758: add esp, 0x14
        pc = 0x85b680; continue; // 85b75b: jmp 0x85b680
      case 0x85b760:
        R.ecx = ((R.edi >>> 0)) | 0; // 85b760: mov ecx, edi
        R.m.w32(((R.edi) | 0) >>> 0, (R.ebp >>> 0)); // 85b762: mov dword ptr [edi], ebp
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 85b764: mov dword ptr [edi + 4], ebp
        R.m.w32(((R.edi + 0x8) | 0) >>> 0, (R.ebp >>> 0)); // 85b767: mov dword ptr [edi + 8], ebp
        R.m.w32(((R.edi + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 85b76a: mov dword ptr [edi + 0xc], ebp
        R.m.w32(((R.edi + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 85b76d: mov dword ptr [edi + 0x10], ebp
        R.m.w32(((R.edi + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 85b770: mov dword ptr [edi + 0x14], ebp
        R.call(0x85ba40, { n: 0, thisEcx: true, calleeClean: false }); // 85b773: call 0x85ba40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b778: test eax, eax
        if (!R.zf) { pc = 0x85b7df; continue; } // 85b77a: jne 0x85b7df
        pc = 0x85b77c; continue;
      case 0x85b77c:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 85b77c: mov eax, dword ptr [0xae235c]
        R.edx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 85b781: mov edx, dword ptr [0xae2350]
        R.esi = (((R.eax + -0x1) | 0)) | 0; // 85b787: lea esi, [eax - 1]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 85b78a: sub eax, edx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 85b78c: cmp esi, eax
        if (R.cL) { pc = 0x85b7d8; continue; } // 85b78e: jl 0x85b7d8
        pc = 0x85b790; continue;
      case 0x85b790:
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 85b790: lea ecx, [esi + esi*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 85b793: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 85b796: add ecx, esi
        R.edi = (((R.esi + R.ecx * 4) | 0)) | 0; // 85b798: lea edi, [esi + ecx*4]
        pc = 0x85b79b; continue;
      case 0x85b79b:
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85b79b: mov edx, dword ptr [0xae23b4]
        R.eax = (((R.edi + R.edx) | 0)) | 0; // 85b7a1: lea eax, [edi + edx]
        R.push((R.eax >>> 0)); // 85b7a4: push eax
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 85b7a5: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85b7aa: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85b7ad: test eax, eax
        if (R.zf) { pc = 0x85b7bb; continue; } // 85b7af: je 0x85b7bb
        pc = 0x85b7b1; continue;
      case 0x85b7b1:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 85b7b1: mov ecx, dword ptr [0xae23b4]
        R.m.w32(((R.edi + R.ecx + 0x69) | 0) >>> 0, (R.ebp >>> 0)); // 85b7b7: mov dword ptr [edi + ecx + 0x69], ebp
        pc = 0x85b7bb; continue;
      case 0x85b7bb:
        R.edx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 85b7bb: mov edx, dword ptr [0xae235c]
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 85b7c1: mov ecx, dword ptr [0xae2350]
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 85b7c7: dec esi
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 85b7c8: sub edx, ecx
        R.edi = (R.sub((R.edi >>> 0), 0x245, 32)) | 0; // 85b7ca: sub edi, 0x245
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 85b7d0: cmp esi, edx
        if (!R.cL) { pc = 0x85b79b; continue; } // 85b7d2: jge 0x85b79b
        pc = 0x85b7d4; continue;
      case 0x85b7d4:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85b7d4: mov edi, dword ptr [esp + 0x10]
        pc = 0x85b7d8; continue;
      case 0x85b7d8:
        R.ecx = ((R.edi >>> 0)) | 0; // 85b7d8: mov ecx, edi
        R.call(0x85dfc0, { n: 285, thisEcx: true, calleeClean: false }); // 85b7da: call 0x85dfc0
        pc = 0x85b7df; continue;
      case 0x85b7df:
        R.eax = ((R.edi >>> 0)) | 0; // 85b7df: mov eax, edi
        R.edi = (R.pop()) | 0; // 85b7e1: pop edi
        R.esi = (R.pop()) | 0; // 85b7e2: pop esi
        R.ebp = (R.pop()) | 0; // 85b7e3: pop ebp
        R.ebx = (R.pop()) | 0; // 85b7e4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 85b7e5: add esp, 0x474
        return R.ret(0); // 85b7eb: ret 
      default: throw new Error(`f_85b670: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
