// 0x57f920 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 57fa10=5t, 68b100=22tc, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57f920(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57f920;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57f920:
        R.push(0xffffffff); // 57f920: push -1
        R.push(0x95891b); // 57f922: push 0x95891b
        R.eax = (0) | 0; // 57f927: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57f92d: push eax
        /* fs */ // 57f92e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 57f935: sub esp, 8
        R.push((R.esi >>> 0)); // 57f938: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57f939: mov esi, ecx
        R.push((R.edi >>> 0)); // 57f93b: push edi
        R.push(0xee); // 57f93c: push 0xee
        R.edi = (((R.esi + 0xbe) | 0)) | 0; // 57f941: lea edi, [esi + 0xbe]
        R.m.w8(((R.esp + 0xc) | 0) >>> 0, 0x1); // 57f947: mov byte ptr [esp + 0xc], 1
        R.m.w8(((R.esp + 0xd) | 0) >>> 0, 0x2); // 57f94c: mov byte ptr [esp + 0xd], 2
        R.m.w8(((R.esp + 0xe) | 0) >>> 0, 0x5); // 57f951: mov byte ptr [esp + 0xe], 5
        R.m.w8(((R.esp + 0xf) | 0) >>> 0, 0x0); // 57f956: mov byte ptr [esp + 0xf], 0
        R.m.w8(((R.edi) | 0) >>> 0, 0x0); // 57f95b: mov byte ptr [edi], 0
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 57f95e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57f963: add esp, 4
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 57f966: mov dword ptr [esp + 0xc], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57f96a: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 57f96c: mov dword ptr [esp + 0x18], 0
        if (R.zf) { pc = 0x57f9c8; continue; } // 57f974: je 0x57f9c8
        pc = 0x57f976; continue;
      case 0x57f976:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57f976: mov cl, byte ptr [esi + 0x100]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57f97c: mov dx, word ptr [esi + 0x40]
        R.push(0x2); // 57f980: push 2
        R.push(0x0); // 57f982: push 0
        R.push(0xffffffff); // 57f984: push -1
        R.push(0x2); // 57f986: push 2
        R.push(0x0); // 57f988: push 0
        R.push(0x1); // 57f98a: push 1
        R.push(0x0); // 57f98c: push 0
        R.push(0x3fc); // 57f98e: push 0x3fc
        R.push((R.ecx >>> 0)); // 57f993: push ecx
        R.push((R.edx >>> 0)); // 57f994: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57f995: mov dl, byte ptr [esi + 0xc4]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 57f99b: lea ecx, [esp + 0x30]
        R.push((R.edi >>> 0)); // 57f99f: push edi
        R.push((R.ecx >>> 0)); // 57f9a0: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57f9a1: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 57f9a7: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57f9a8: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 57f9ae: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57f9af: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 57f9b2: push edx
        R.push(0x0); // 57f9b3: push 0
        R.push(0x0); // 57f9b5: push 0
        R.push((R.ecx >>> 0)); // 57f9b7: push ecx
        R.push(0x0); // 57f9b8: push 0
        R.push(0x0); // 57f9ba: push 0
        R.push(0x9); // 57f9bc: push 9
        R.push((R.esi >>> 0)); // 57f9be: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 57f9bf: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 57f9c1: call 0x68b100
        pc = 0x57f9ca; continue; // 57f9c6: jmp 0x57f9ca
      case 0x57f9c8:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57f9c8: xor eax, eax
        pc = 0x57f9ca; continue;
      case 0x57f9ca:
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57f9ca: movsx edx, byte ptr [esi + 0x100]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 57f9d1: mov ecx, dword ptr [esi + 0xc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xffffffff); // 57f9d4: mov dword ptr [esp + 0x18], 0xffffffff
        R.m.w32(((R.ecx + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 57f9dc: mov dword ptr [ecx + edx*4], eax
        R.ecx = ((R.esi >>> 0)) | 0; // 57f9df: mov ecx, esi
        R.edx = (((R.m.u8(((R.esi + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 57f9e1: movsx edx, byte ptr [esi + 0x100]
        R.m.w8(((R.edi) | 0) >>> 0, 0x1); // 57f9e8: mov byte ptr [edi], 1
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edx >>> 0)); // 57f9eb: mov dword ptr [esi + 0x30], edx
        R.call(0x57fa10, { n: 5, thisEcx: true, calleeClean: false }); // 57f9ee: call 0x57fa10
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57f9f3: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 57f9f7: pop edi
        R.esi = (R.pop()) | 0; // 57f9f8: pop esi
        /* fs */ // 57f9f9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57fa00: add esp, 0x14
        return R.ret(0); // 57fa03: ret 
      default: throw new Error(`f_57f920: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
