// 0x5cb9e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b4f0=1, 549ef0=2tc, 54c8e0=2tc, 5abc30=1tc, 5acbe0=9tc, 68d020=0t, 68d040=13t, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5cb9e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5cb9e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5cb9e0:
        R.push(0xffffffff); // 5cb9e0: push -1
        R.push(0x95a380); // 5cb9e2: push 0x95a380
        R.eax = (0) | 0; // 5cb9e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5cb9ed: push eax
        /* fs */ // 5cb9ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 5cb9f5: sub esp, 0x28
        R.push((R.esi >>> 0)); // 5cb9f8: push esi
        R.push((R.edi >>> 0)); // 5cb9f9: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5cb9fa: lea ecx, [esp + 0x20]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5cb9fe: call 0x68d020
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5cba03: mov esi, dword ptr [esp + 0x40]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5cba07: mov dword ptr [esp + 0x38], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4d) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cba0f: mov ax, word ptr [esi + 0x4d]
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) & 0x300, 16)) & 0xffff) << 0)) | 0; // 5cba13: and ax, 0x300
        R.sub(((R.eax >>> 0) & 0xffff), 0x100, 16); // 5cba17: cmp ax, 0x100
        if (!R.zf) { pc = 0x5cba22; continue; } // 5cba1b: jne 0x5cba22
        pc = 0x5cba1d; continue;
      case 0x5cba1d:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5cba1d: mov eax, dword ptr [esi + 0x1c]
        pc = 0x5cba3b; continue; // 5cba20: jmp 0x5cba3b
      case 0x5cba22:
        R.sub(((R.eax >>> 0) & 0xffff), 0x200, 16); // 5cba22: cmp ax, 0x200
        if (!R.zf) { pc = 0x5cbac6; continue; } // 5cba26: jne 0x5cbac6
        pc = 0x5cba2c; continue;
      case 0x5cba2c:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 5cba2c: mov ecx, dword ptr [esi + 0x1c]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5cba2f: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 5cba32: push edx
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 5cba33: call 0x53b4f0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5cba38: add esp, 4
        pc = 0x5cba3b; continue;
      case 0x5cba3b:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5cba3b: mov edi, dword ptr [eax]
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 5cba3d: cmp edi, -1
        if (R.zf) { pc = 0x5cbac6; continue; } // 5cba40: je 0x5cbac6
        pc = 0x5cba46; continue;
      case 0x5cba46:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cba46: mov ax, word ptr [esi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5cba4a: mov cx, word ptr [esi + 0x2a]
        R.push((R.eax >>> 0)); // 5cba4e: push eax
        R.push((R.ecx >>> 0)); // 5cba4f: push ecx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5cba50: lea ecx, [esp + 0x10]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5cba54: call 0x549ef0
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5cba59: lea edx, [esp + 0x10]
        R.push(0x1); // 5cba5d: push 1
        R.push((R.edx >>> 0)); // 5cba5f: push edx
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5cba60: lea ecx, [esp + 0x10]
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 5cba64: mov byte ptr [esp + 0x40], 1
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5cba69: call 0x54c8e0
        R.push((R.eax >>> 0)); // 5cba6e: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 5cba6f: lea eax, [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5cba73: push eax
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5cba74: lea ecx, [esp + 0x10]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5cba78: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0xa) | 0) >>> 0)) | 0; // 5cba7d: mov eax, dword ptr [esp + 0xa]
        R.push(0xffffffff); // 5cba81: push -1
        R.push(0xfffffffe); // 5cba83: push -2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5cba85: lea ecx, [esp + 0x28]
        R.push(0xffffffff); // 5cba89: push -1
        R.push((R.ecx >>> 0)); // 5cba8b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5cba8c: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 5cba90: push edi
        R.push((R.eax >>> 0)); // 5cba91: push eax
        R.push((R.ecx >>> 0)); // 5cba92: push ecx
        R.push((R.eax >>> 0)); // 5cba93: push eax
        R.push((R.ecx >>> 0)); // 5cba94: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cba95: mov ecx, dword ptr [0xae2a58]
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5cba9b: call 0x5acbe0
        R.edx = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 5cbaa0: mov edx, dword ptr [esp + 0x22]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5cbaa4: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.edx >>> 0)); // 5cbaa8: mov dword ptr [esp + 0x2a], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5cbaac: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5cbab1: test eax, eax
        if (R.zf) { pc = 0x5cbac1; continue; } // 5cbab3: je 0x5cbac1
        pc = 0x5cbab5; continue;
      case 0x5cbab5:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cbab5: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 5cbabb: push eax
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5cbabc: call 0x5abc30
        pc = 0x5cbac1; continue;
      case 0x5cbac1:
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x0); // 5cbac1: mov byte ptr [esp + 0x38], 0
        pc = 0x5cbac6; continue;
      case 0x5cbac6:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 5cbac6: mov ecx, dword ptr [0xae2a58]
        R.push((R.esi >>> 0)); // 5cbacc: push esi
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5cbacd: call 0x5abc30
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5cbad2: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 5cbad6: mov dword ptr [esp + 0x38], 0xffffffff
        R.call(0x68d040, { n: 13, thisEcx: true, calleeClean: false }); // 5cbade: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5cbae3: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 5cbae7: pop edi
        R.esi = (R.pop()) | 0; // 5cbae8: pop esi
        /* fs */ // 5cbae9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 5cbaf0: add esp, 0x34
        return R.ret(1); // 5cbaf3: ret 4
      default: throw new Error(`f_5cb9e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
