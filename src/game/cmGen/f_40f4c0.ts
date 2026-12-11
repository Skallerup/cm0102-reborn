// 0x40f4c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_40f4c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x40f4c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x40f4c0:
        R.push(0xffffffff); // 40f4c0: push -1
        R.push(0x9538e8); // 40f4c2: push 0x9538e8
        R.eax = (0) | 0; // 40f4c7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 40f4cd: push eax
        /* fs */ // 40f4ce: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 40f4d5: sub esp, 8
        R.push((R.ebx >>> 0)); // 40f4d8: push ebx
        R.push((R.esi >>> 0)); // 40f4d9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 40f4da: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 40f4dc: mov al, 2
        R.ecx = ((R.ecx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 40f4de: mov cl, 3
        R.push(0x5); // 40f4e0: push 5
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 40f4e2: mov byte ptr [esi + 0x43], al
        R.m.w8(((R.esi + 0xc6) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 40f4e5: mov byte ptr [esi + 0xc6], al
        R.m.w8(((R.esi + 0xbe) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 40f4eb: mov byte ptr [esi + 0xbe], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40f4f1: mov ax, word ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 40f4f5: push eax
        R.m.w8(((R.esi + 0xc2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40f4f6: mov byte ptr [esi + 0xc2], cl
        R.m.w8(((R.esi + 0xc7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40f4fc: mov byte ptr [esi + 0xc7], cl
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 40f502: xor ebx, ebx
        R.m.w8(((R.esi + 0x4a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 40f504: mov byte ptr [esi + 0x4a], cl
        R.push(0x5); // 40f507: push 5
        R.push(0x5); // 40f509: push 5
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 40f50b: lea ecx, [esp + 0x18]
        R.m.w16(((R.esi + 0x3c) | 0) >>> 0, 0x1); // 40f50f: mov word ptr [esi + 0x3c], 1
        R.m.w8(((R.esi + 0xc3) | 0) >>> 0, 0x1); // 40f515: mov byte ptr [esi + 0xc3], 1
        R.m.w8(((R.esi + 0xc4) | 0) >>> 0, 0xa); // 40f51c: mov byte ptr [esi + 0xc4], 0xa
        R.m.w8(((R.esi + 0xc5) | 0) >>> 0, 0x1); // 40f523: mov byte ptr [esi + 0xc5], 1
        R.m.w8(((R.esi + 0xbf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f52a: mov byte ptr [esi + 0xbf], bl
        R.m.w8(((R.esi + 0xc0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f530: mov byte ptr [esi + 0xc0], bl
        R.m.w8(((R.esi + 0xc1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 40f536: mov byte ptr [esi + 0xc1], bl
        R.m.w8(((R.esi + 0x49) | 0) >>> 0, 0x7); // 40f53c: mov byte ptr [esi + 0x49], 7
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 40f540: call 0x549f70
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 40f545: mov cx, word ptr [esp + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 40f54a: mov edx, dword ptr [esi]
        R.m.w16(((R.esi + 0xb6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 40f54c: mov word ptr [esi + 0xb6], cx
        R.eax = (((R.esi + 0x3a) | 0)) | 0; // 40f553: lea eax, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 40f556: push ebx
        R.ecx = (((R.esi + 0xa9) | 0)) | 0; // 40f557: lea ecx, [esi + 0xa9]
        R.push((R.eax >>> 0)); // 40f55d: push eax
        R.push((R.ecx >>> 0)); // 40f55e: push ecx
        R.push(0xffffffff); // 40f55f: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 40f561: mov ecx, esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebx >>> 0)); // 40f563: mov dword ptr [esp + 0x28], ebx
        R.m.w16(((R.esi + 0xb8) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40f567: mov word ptr [esi + 0xb8], bx
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 40f56e: call dword ptr [edx + 0x3c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 40f571: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.eax >>> 0)); // 40f575: mov dword ptr [esi + 0xba], eax
        R.esi = (R.pop()) | 0; // 40f57b: pop esi
        R.eax = (0x1) | 0; // 40f57c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 40f581: pop ebx
        /* fs */ // 40f582: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 40f589: add esp, 0x14
        return R.ret(0); // 40f58c: ret 
      default: throw new Error(`f_40f4c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
