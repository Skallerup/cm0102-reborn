// 0x903b50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_903b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x903b50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x903b50:
        R.push((R.ebp >>> 0)); // 903b50: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 903b51: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 903b53: and esp, 0xfffffff8
        R.push((R.ecx >>> 0)); // 903b56: push ecx
        R.push((R.ebx >>> 0)); // 903b57: push ebx
        R.push((R.ebp >>> 0)); // 903b58: push ebp
        R.push((R.esi >>> 0)); // 903b59: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 903b5a: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 903b5c: xor ebx, ebx
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 903b5e: xor dl, dl
        R.sub(R.m.u8(((R.esi + 0x438) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 903b60: cmp byte ptr [esi + 0x438], bl
        if (R.cLE) { pc = 0x903c6e; continue; } // 903b66: jle 0x903c6e
        pc = 0x903b6c; continue;
      case 0x903b6c:
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903b6c: movsx eax, dl
        R.sub(R.m.u16(((0xae2c92) | 0) >>> 0), 0x7d1, 16); // 903b6f: cmp word ptr [0xae2c92], 0x7d1
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 903b78: lea eax, [eax + eax*8]
        R.ecx = (((R.esi + R.eax * 2) | 0)) | 0; // 903b7b: lea ecx, [esi + eax*2]
        R.eax = (R.m.u32(((R.esi + R.eax * 2 + 0x4) | 0) >>> 0)) | 0; // 903b7e: mov eax, dword ptr [esi + eax*2 + 4]
        if (R.zf) { pc = 0x903c38; continue; } // 903b82: je 0x903c38
        pc = 0x903b88; continue;
      case 0x903b88:
        R.ebx = (R.m.u32(((R.eax + 0xe8) | 0) >>> 0)) | 0; // 903b88: mov ebx, dword ptr [eax + 0xe8]
        R.m.w32(((R.eax + 0xe0) | 0) >>> 0, (R.ebx >>> 0)); // 903b8e: mov dword ptr [eax + 0xe0], ebx
        R.ebx = (R.m.u32(((R.eax + 0xec) | 0) >>> 0)) | 0; // 903b94: mov ebx, dword ptr [eax + 0xec]
        R.m.w32(((R.eax + 0xe4) | 0) >>> 0, (R.ebx >>> 0)); // 903b9a: mov dword ptr [eax + 0xe4], ebx
        R.ebx = (R.m.u32(((R.eax + 0xf0) | 0) >>> 0)) | 0; // 903ba0: mov ebx, dword ptr [eax + 0xf0]
        R.m.w32(((R.eax + 0xe8) | 0) >>> 0, (R.ebx >>> 0)); // 903ba6: mov dword ptr [eax + 0xe8], ebx
        R.ebx = (R.m.u32(((R.eax + 0xf4) | 0) >>> 0)) | 0; // 903bac: mov ebx, dword ptr [eax + 0xf4]
        R.m.w32(((R.eax + 0xec) | 0) >>> 0, (R.ebx >>> 0)); // 903bb2: mov dword ptr [eax + 0xec], ebx
        R.ebx = (R.m.u32(((R.eax + 0xf8) | 0) >>> 0)) | 0; // 903bb8: mov ebx, dword ptr [eax + 0xf8]
        R.m.w32(((R.eax + 0xf0) | 0) >>> 0, (R.ebx >>> 0)); // 903bbe: mov dword ptr [eax + 0xf0], ebx
        R.ebx = (R.m.u32(((R.eax + 0xfc) | 0) >>> 0)) | 0; // 903bc4: mov ebx, dword ptr [eax + 0xfc]
        R.m.w32(((R.eax + 0xf4) | 0) >>> 0, (R.ebx >>> 0)); // 903bca: mov dword ptr [eax + 0xf4], ebx
        R.ebx = (R.m.u32(((R.eax + 0x100) | 0) >>> 0)) | 0; // 903bd0: mov ebx, dword ptr [eax + 0x100]
        R.m.w32(((R.eax + 0xf8) | 0) >>> 0, (R.ebx >>> 0)); // 903bd6: mov dword ptr [eax + 0xf8], ebx
        R.ebx = (R.m.u32(((R.eax + 0x104) | 0) >>> 0)) | 0; // 903bdc: mov ebx, dword ptr [eax + 0x104]
        R.m.w32(((R.eax + 0xfc) | 0) >>> 0, (R.ebx >>> 0)); // 903be2: mov dword ptr [eax + 0xfc], ebx
        R.ebx = (R.m.u32(((R.eax + 0x108) | 0) >>> 0)) | 0; // 903be8: mov ebx, dword ptr [eax + 0x108]
        R.m.w32(((R.eax + 0x100) | 0) >>> 0, (R.ebx >>> 0)); // 903bee: mov dword ptr [eax + 0x100], ebx
        R.ebx = (R.m.u32(((R.eax + 0x10c) | 0) >>> 0)) | 0; // 903bf4: mov ebx, dword ptr [eax + 0x10c]
        R.m.w32(((R.eax + 0x104) | 0) >>> 0, (R.ebx >>> 0)); // 903bfa: mov dword ptr [eax + 0x104], ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903c00: mov bl, byte ptr [ecx + 0x11]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 903c03: test bl, bl
        if (R.zf) { pc = 0x903c2a; continue; } // 903c05: je 0x903c2a
        pc = 0x903c07; continue;
      case 0x903c07:
        R.ebp = (((R.m.u16(((R.ecx + 0xf) | 0) >>> 0)) << 16 >> 16)) | 0; // 903c07: movsx ebp, word ptr [ecx + 0xf]
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903c0b: movsx ebx, bl
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebp >>> 0)); // 903c0e: mov dword ptr [esp + 0xc], ebp
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 903c12: fild dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 903c16: mov dword ptr [esp + 0xc], ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 903c1a: xor ebx, ebx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 903c1c: fild dword ptr [esp + 0xc]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 903c20: fdivp st(1)
        R.m.wf64(((R.eax + 0x108) | 0) >>> 0, R.st[0]); R.fpop(); // 903c22: fstp qword ptr [eax + 0x108]
        pc = 0x903c38; continue; // 903c28: jmp 0x903c38
      case 0x903c2a:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 903c2a: xor ebx, ebx
        R.m.w32(((R.eax + 0x108) | 0) >>> 0, (R.ebx >>> 0)); // 903c2c: mov dword ptr [eax + 0x108], ebx
        R.m.w32(((R.eax + 0x10c) | 0) >>> 0, (R.ebx >>> 0)); // 903c32: mov dword ptr [eax + 0x10c], ebx
        pc = 0x903c38; continue;
      case 0x903c38:
        R.fpush(R.f64(((R.eax + 0x100) | 0))); // 903c38: fld qword ptr [eax + 0x100]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xf8) | 0)); // 903c3e: fadd qword ptr [eax + 0xf8]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903c44: inc dl
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xf0) | 0)); // 903c46: fadd qword ptr [eax + 0xf0]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xe8) | 0)); // 903c4c: fadd qword ptr [eax + 0xe8]
        R.st[0] = R.st[0] + R.f64(((R.eax + 0xe0) | 0)); // 903c52: fadd qword ptr [eax + 0xe0]
        R.m.wf32(((R.ecx + 0x8) | 0) >>> 0, R.st[0]); R.fpop(); // 903c58: fstp dword ptr [ecx + 8]
        R.m.w8(((R.ecx + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903c5b: mov byte ptr [ecx + 0x11], bl
        R.m.w16(((R.ecx + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 903c5e: mov word ptr [ecx + 0xf], bx
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esi + 0x438) | 0) >>> 0), 8); // 903c62: cmp dl, byte ptr [esi + 0x438]
        if (R.cL) { pc = 0x903b6c; continue; } // 903c68: jl 0x903b6c
        pc = 0x903c6e; continue;
      case 0x903c6e:
        R.ecx = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 903c6e: movsx ecx, byte ptr [esi + 0x438]
        R.push(0x905cb0); // 903c75: push 0x905cb0
        R.push(0x12); // 903c7a: push 0x12
        R.push((R.ecx >>> 0)); // 903c7c: push ecx
        R.push((R.esi >>> 0)); // 903c7d: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 903c7e: call 0x945333
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903c83: mov al, byte ptr [esi + 0x438]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 903c89: add esp, 0x10
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 903c8c: cmp al, bl
        if (R.cLE) { pc = 0x903cb5; continue; } // 903c8e: jle 0x903cb5
        pc = 0x903c90; continue;
      case 0x903c90:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 903c90: movsx eax, bl
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 903c93: lea edx, [eax + eax*8]
        R.eax = (R.m.u32(((R.esi + R.edx * 2 + 0x4) | 0) >>> 0)) | 0; // 903c96: mov eax, dword ptr [esi + edx*2 + 4]
        R.push((R.eax >>> 0)); // 903c9a: push eax
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 903c9b: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 903ca0: add esp, 4
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 903ca3: mov byte ptr [eax + 0x1df], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) & 0xff) << 0)) | 0; // 903ca9: mov al, byte ptr [esi + 0x438]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 903caf: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 903cb1: cmp bl, al
        if (R.cL) { pc = 0x903c90; continue; } // 903cb3: jl 0x903c90
        pc = 0x903cb5; continue;
      case 0x903cb5:
        R.esi = (R.pop()) | 0; // 903cb5: pop esi
        R.ebp = (R.pop()) | 0; // 903cb6: pop ebp
        R.ebx = (R.pop()) | 0; // 903cb7: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 903cb8: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 903cba: pop ebp
        return R.ret(0); // 903cbb: ret 
      default: throw new Error(`f_903b50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
