// 0x574a20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 682f70=1tc, 683010=2tc, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_574a20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x574a20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x574a20:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 574a20: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 574a26: push ebx
        R.push((R.ebp >>> 0)); // 574a27: push ebp
        R.push((R.esi >>> 0)); // 574a28: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 574a29: mov esi, ecx
        R.push(0x49c); // 574a2b: push 0x49c
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 574a30: xor bl, bl
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x14); // 574a32: mov word ptr [esi + 0x3e], 0x14
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 574a38: call 0x944e46
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 574a3d: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 574a3f: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 574a42: cmp eax, ebp
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 574a44: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x574ab4; continue; } // 574a4a: jne 0x574ab4
        pc = 0x574a4c; continue;
      case 0x574a4c:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 574a4c: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 574a50: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 574a57: push eax
        R.push((R.ecx >>> 0)); // 574a58: push ecx
        R.push((R.ebp >>> 0)); // 574a59: push ebp
        R.push((R.ebp >>> 0)); // 574a5a: push ebp
        R.push(0x9c43b0); // 574a5b: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574a60: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574a65: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 574a68: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 574a6c: lea eax, [esp + 0x10c]
        R.push(0x1ee); // 574a73: push 0x1ee
        R.push((R.edx >>> 0)); // 574a78: push edx
        R.push((R.eax >>> 0)); // 574a79: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 574a7a: call 0x90d130
        R.push((R.eax >>> 0)); // 574a7f: push eax
        R.push(0x9870e8); // 574a80: push 0x9870e8
        R.push(0xae24d0); // 574a85: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 574a8a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 574a8f: push ebp
        R.push(0xae24d0); // 574a90: push 0xae24d0
        R.push(0x9870e0); // 574a95: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 574a9a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 574a9f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 574aa2: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 574aa8: xor eax, eax
        R.esi = (R.pop()) | 0; // 574aaa: pop esi
        R.ebp = (R.pop()) | 0; // 574aab: pop ebp
        R.ebx = (R.pop()) | 0; // 574aac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574aad: add esp, 0x200
        return R.ret(0); // 574ab3: ret 
      case 0x574ab4:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 574ab4: mov eax, dword ptr [0xae235c]
        R.push((R.edi >>> 0)); // 574ab9: push edi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 574aba: mov edi, dword ptr [0xae23b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574ac0: test eax, eax
        if (R.cLE) { pc = 0x574b05; continue; } // 574ac2: jle 0x574b05
        pc = 0x574ac4; continue;
      case 0x574ac4:
        R.eax = (R.m.u32(((R.edi + 0x57) | 0) >>> 0)) | 0; // 574ac4: mov eax, dword ptr [edi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574ac7: test eax, eax
        if (R.zf) { pc = 0x574af1; continue; } // 574ac9: je 0x574af1
        pc = 0x574acb; continue;
      case 0x574acb:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 574acb: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf5bc) | 0) >>> 0)) | 0; // 574acd: mov eax, dword ptr [0x9cf5bc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 574ad2: cmp ecx, eax
        if (!R.zf) { pc = 0x574af1; continue; } // 574ad4: jne 0x574af1
        pc = 0x574ad6; continue;
      case 0x574ad6:
        R.push(0x0); // 574ad6: push 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 574ad8: mov al, bl
        R.push(0x0); // 574ada: push 0
        R.push((R.edi >>> 0)); // 574adc: push edi
        R.push((R.eax >>> 0)); // 574add: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 574ade: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 574ae0: inc bl
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 574ae2: call 0x687430
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 574ae7: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 574aeb: cmp dx, word ptr [esi + 0x3e]
        if (R.zf) { pc = 0x574b05; continue; } // 574aef: je 0x574b05
        pc = 0x574af1; continue;
      case 0x574af1:
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 574af1: mov ecx, dword ptr [0xae235c]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 574af7: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 574af8: movsx eax, bp
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 574afb: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 574b01: cmp eax, ecx
        if (R.cL) { pc = 0x574ac4; continue; } // 574b03: jl 0x574ac4
        pc = 0x574b05; continue;
      case 0x574b05:
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 574b05: movsx cx, bl
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 574b09: cmp cx, word ptr [esi + 0x3e]
        R.edi = (R.pop()) | 0; // 574b0d: pop edi
        if (R.zf) { pc = 0x574b1c; continue; } // 574b0e: je 0x574b1c
        pc = 0x574b10; continue;
      case 0x574b10:
        R.esi = (R.pop()) | 0; // 574b10: pop esi
        R.ebp = (R.pop()) | 0; // 574b11: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 574b12: xor eax, eax
        R.ebx = (R.pop()) | 0; // 574b14: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574b15: add esp, 0x200
        return R.ret(0); // 574b1b: ret 
      case 0x574b1c:
        R.push(0x3d090); // 574b1c: push 0x3d090
        R.ecx = ((R.esi >>> 0)) | 0; // 574b21: mov ecx, esi
        R.call(0x682f70, { n: 1, thisEcx: true, calleeClean: true }); // 574b23: call 0x682f70
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 574b28: mov dword ptr [esi + 0x28], eax
        R.m.w8(((R.esi + 0xe1) | 0) >>> 0, 0x1); // 574b2b: mov byte ptr [esi + 0xe1], 1
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7cf, 16); // 574b32: cmp word ptr [0xae2c92], 0x7cf
        R.push(0x0); // 574b3b: push 0
        if (R.cBE) { pc = 0x574b46; continue; } // 574b3d: jbe 0x574b46
        pc = 0x574b3f; continue;
      case 0x574b3f:
        R.push(0xb71b00); // 574b3f: push 0xb71b00
        pc = 0x574b4b; continue; // 574b44: jmp 0x574b4b
      case 0x574b46:
        R.push(0x4c4b40); // 574b46: push 0x4c4b40
        pc = 0x574b4b; continue;
      case 0x574b4b:
        R.ecx = ((R.esi >>> 0)) | 0; // 574b4b: mov ecx, esi
        R.call(0x683010, { n: 2, thisEcx: true, calleeClean: true }); // 574b4d: call 0x683010
        R.esi = (R.pop()) | 0; // 574b52: pop esi
        R.ebp = (R.pop()) | 0; // 574b53: pop ebp
        R.eax = (0x1) | 0; // 574b54: mov eax, 1
        R.ebx = (R.pop()) | 0; // 574b59: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574b5a: add esp, 0x200
        return R.ret(0); // 574b60: ret 
      default: throw new Error(`f_574a20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
