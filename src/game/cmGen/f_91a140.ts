// 0x91a140 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68b100=22tc, 91a240=5t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91a140(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91a140;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91a140:
        R.push(0xffffffff); // 91a140: push -1
        R.push(0x965a1b); // 91a142: push 0x965a1b
        R.eax = (0) | 0; // 91a147: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91a14d: push eax
        /* fs */ // 91a14e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 91a155: sub esp, 8
        R.push((R.ebp >>> 0)); // 91a158: push ebp
        R.push((R.esi >>> 0)); // 91a159: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 91a15a: mov esi, ecx
        R.push((R.edi >>> 0)); // 91a15c: push edi
        R.push(0xee); // 91a15d: push 0xee
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x1); // 91a162: mov byte ptr [esp + 0x10], 1
        R.edi = ((R.edi & 0xffff0000) | (((((R.m.u8(((R.esi + 0xff) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 91a167: movsx di, byte ptr [esi + 0xff]
        R.ebp = (((R.esi + 0xbe) | 0)) | 0; // 91a16f: lea ebp, [esi + 0xbe]
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, 0x2); // 91a175: mov byte ptr [esp + 0x11], 2
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x5); // 91a17a: mov byte ptr [esp + 0x12], 5
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 91a17f: mov byte ptr [esp + 0x13], 0
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 91a184: add edi, 2
        R.m.w8(((R.ebp) | 0) >>> 0, 0x0); // 91a187: mov byte ptr [ebp], 0
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 91a18b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a190: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91a193: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a197: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 91a199: mov dword ptr [esp + 0x1c], 0
        if (R.zf) { pc = 0x91a1f4; continue; } // 91a1a1: je 0x91a1f4
        pc = 0x91a1a3; continue;
      case 0x91a1a3:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a1a3: mov cl, byte ptr [esi + 0x100]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a1a9: mov dx, word ptr [esi + 0x40]
        R.push(0x2); // 91a1ad: push 2
        R.push(0x0); // 91a1af: push 0
        R.push(0xffffffff); // 91a1b1: push -1
        R.push(0x2); // 91a1b3: push 2
        R.push(0x0); // 91a1b5: push 0
        R.push(0x4); // 91a1b7: push 4
        R.push(0x0); // 91a1b9: push 0
        R.push(0x3fc); // 91a1bb: push 0x3fc
        R.push((R.ecx >>> 0)); // 91a1c0: push ecx
        R.push((R.edx >>> 0)); // 91a1c1: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a1c2: mov dl, byte ptr [esi + 0xc4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 91a1c8: lea ecx, [esp + 0x34]
        R.push((R.ebp >>> 0)); // 91a1cc: push ebp
        R.push((R.ecx >>> 0)); // 91a1cd: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a1ce: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 91a1d4: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a1d5: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 91a1db: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 91a1dc: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 91a1df: push edx
        R.push(0x0); // 91a1e0: push 0
        R.push(0x0); // 91a1e2: push 0
        R.push((R.ecx >>> 0)); // 91a1e4: push ecx
        R.push(0x0); // 91a1e5: push 0
        R.push(0x0); // 91a1e7: push 0
        R.push((R.edi >>> 0)); // 91a1e9: push edi
        R.push((R.esi >>> 0)); // 91a1ea: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 91a1eb: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 91a1ed: call 0x68b100
        pc = 0x91a1f6; continue; // 91a1f2: jmp 0x91a1f6
      case 0x91a1f4:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91a1f4: xor eax, eax
        pc = 0x91a1f6; continue;
      case 0x91a1f6:
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a1f6: movsx edx, byte ptr [esi + 0x100]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 91a1fd: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 91a200: mov dword ptr [esp + 0x1c], 0xffffffff
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 91a208: mov dword ptr [ecx + edx*4], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 91a20b: mov ecx, esi
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 91a20d: movsx edx, byte ptr [esi + 0x100]
        R.m.w8(((R.ebp) | 0) >>> 0, 0x1); // 91a214: mov byte ptr [ebp], 1
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 91a218: mov dword ptr [esi + 0x30], edx
        R.call(0x91a240, { n: 5, thisEcx: true, calleeClean: false }); // 91a21b: call 0x91a240
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91a220: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 91a224: pop edi
        R.esi = (R.pop()) | 0; // 91a225: pop esi
        R.ebp = (R.pop()) | 0; // 91a226: pop ebp
        /* fs */ // 91a227: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91a22e: add esp, 0x14
        return R.ret(0); // 91a231: ret 
      default: throw new Error(`f_91a140: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
