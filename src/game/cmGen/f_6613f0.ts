// 0x6613f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6613f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6613f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6613f0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 6613f0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 6613f6: push ebx
        R.push((R.esi >>> 0)); // 6613f7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6613f8: mov esi, ecx
        R.push(0x24); // 6613fa: push 0x24
        R.m.w8(((R.esi + 0x8) | 0) >>> 0, 0x3); // 6613fc: mov byte ptr [esi + 8], 3
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 661400: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 661405: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 661407: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 66140a: cmp eax, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 66140c: mov dword ptr [esi + 4], eax
        if (!R.zf) { pc = 0x661473; continue; } // 66140f: jne 0x661473
        pc = 0x661411; continue;
      case 0x661411:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 661411: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 661415: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 66141c: push eax
        R.push((R.ecx >>> 0)); // 66141d: push ecx
        R.push((R.ebx >>> 0)); // 66141e: push ebx
        R.push((R.ebx >>> 0)); // 66141f: push ebx
        R.push(0x9ea9a4); // 661420: push 0x9ea9a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 661425: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 66142a: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 66142d: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 661431: lea eax, [esp + 0x108]
        R.push(0x52); // 661438: push 0x52
        R.push((R.edx >>> 0)); // 66143a: push edx
        R.push((R.eax >>> 0)); // 66143b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 66143c: call 0x90d130
        R.push((R.eax >>> 0)); // 661441: push eax
        R.push(0x9870e8); // 661442: push 0x9870e8
        R.push(0xae24d0); // 661447: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 66144c: call 0x944c9f
        R.push((R.ebx >>> 0)); // 661451: push ebx
        R.push(0xae24d0); // 661452: push 0xae24d0
        R.push(0x9870e0); // 661457: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 66145c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 661461: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 661464: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 66146a: pop esi
        R.ebx = (R.pop()) | 0; // 66146b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 66146c: add esp, 0x200
        return R.ret(0); // 661472: ret 
      case 0x661473:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 661473: or dl, 0xff
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 661476: mov cl, 1
        R.m.w8(((R.eax) | 0) >>> 0, 0xe); // 661478: mov byte ptr [eax], 0xe
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 66147b: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 66147e: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 661481: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 661484: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 661488: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 66148b: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, 0xe); // 66148e: mov byte ptr [eax + 6], 0xe
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 661492: add eax, 6
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 661495: mov byte ptr [eax + 1], bl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, 0x4); // 661498: mov byte ptr [eax + 2], 4
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1b); // 66149c: mov byte ptr [eax + 3], 0x1b
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x9); // 6614a0: mov byte ptr [eax + 4], 9
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6614a4: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6614a7: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0xc, 32)) | 0; // 6614aa: add eax, 0xc
        R.m.w8(((R.eax) | 0) >>> 0, 0xe); // 6614ad: mov byte ptr [eax], 0xe
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6614b0: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6614b3: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x2); // 6614b6: mov byte ptr [eax + 3], 2
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6614ba: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6614bd: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6614c0: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, 0xe); // 6614c3: mov byte ptr [eax + 0x12], 0xe
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 6614c7: add eax, 0x12
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6614ca: mov byte ptr [eax + 1], cl
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6614cd: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1f); // 6614d0: mov byte ptr [eax + 3], 0x1f
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6614d4: mov byte ptr [eax + 4], bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6614d7: mov byte ptr [eax + 5], bl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6614da: mov eax, dword ptr [esi + 4]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 6614dd: add eax, 0x18
        R.m.w8(((R.eax) | 0) >>> 0, 0xe); // 6614e0: mov byte ptr [eax], 0xe
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 6614e3: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6614e7: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6614ea: mov byte ptr [eax + 3], cl
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x6); // 6614ed: mov byte ptr [eax + 4], 6
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6614f1: mov byte ptr [eax + 5], cl
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6614f4: mov eax, dword ptr [esi + 4]
        R.m.w8(((R.eax + 0x23) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6614f7: mov byte ptr [eax + 0x23], bl
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 6614fa: add eax, 0x1e
        R.esi = (R.pop()) | 0; // 6614fd: pop esi
        R.ebx = (R.pop()) | 0; // 6614fe: pop ebx
        R.m.w8(((R.eax) | 0) >>> 0, 0xe); // 6614ff: mov byte ptr [eax], 0xe
        R.m.w8(((R.eax + 0x1) | 0) >>> 0, 0x2); // 661502: mov byte ptr [eax + 1], 2
        R.m.w8(((R.eax + 0x2) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 661506: mov byte ptr [eax + 2], dl
        R.m.w8(((R.eax + 0x3) | 0) >>> 0, 0x1e); // 661509: mov byte ptr [eax + 3], 0x1e
        R.m.w8(((R.eax + 0x4) | 0) >>> 0, 0x3); // 66150d: mov byte ptr [eax + 4], 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 661511: add esp, 0x200
        return R.ret(0); // 661517: ret 
      default: throw new Error(`f_6613f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
