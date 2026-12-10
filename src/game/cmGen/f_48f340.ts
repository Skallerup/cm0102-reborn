// 0x48f340 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48f340(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48f340;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48f340:
        R.push(0xffffffff); // 48f340: push -1
        R.push(0x956108); // 48f342: push 0x956108
        R.eax = (0) | 0; // 48f347: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 48f34d: push eax
        /* fs */ // 48f34e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x20, 32)) | 0; // 48f355: sub esp, 0x20
        R.push((R.esi >>> 0)); // 48f358: push esi
        R.push((R.edi >>> 0)); // 48f359: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 48f35a: mov edi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x0); // 48f35c: mov dword ptr [esp + 0xc], 0
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 48f364: lea ecx, [esp + 0x10]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 48f368: call 0x54a110
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 48f36d: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 48f36f: lea ecx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 48f373: push ecx
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 48f374: lea edx, [esp + 0xc]
        R.ecx = (((R.esp + 0xe) | 0)) | 0; // 48f378: lea ecx, [esp + 0xe]
        R.push((R.edx >>> 0)); // 48f37c: push edx
        R.push((R.ecx >>> 0)); // 48f37d: push ecx
        R.push(0xffffffff); // 48f37e: push -1
        R.ecx = ((R.edi >>> 0)) | 0; // 48f380: mov ecx, edi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 48f382: mov dword ptr [esp + 0x40], 0
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 48f38a: call dword ptr [eax + 0x3c]
        R.esi = ((R.eax >>> 0)) | 0; // 48f38d: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 48f38f: test esi, esi
        if (R.zf) { pc = 0x48f3e8; continue; } // 48f391: je 0x48f3e8
        pc = 0x48f393; continue;
      case 0x48f393:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 48f393: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48f397: test eax, eax
        if (R.zf) { pc = 0x48f3b8; continue; } // 48f399: je 0x48f3b8
        pc = 0x48f39b; continue;
      case 0x48f39b:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f39b: mov dx, word ptr [esi + 2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f39f: mov ax, word ptr [esi]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 48f3a2: add dx, word ptr [edi + 0x40]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 48f3a6: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 48f3aa: push edx
        R.push((R.eax >>> 0)); // 48f3ab: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 48f3ac: call 0x549ef0
        R.push((R.eax >>> 0)); // 48f3b1: push eax
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 48f3b2: lea ecx, [esp + 0x24]
        pc = 0x48f3d5; continue; // 48f3b6: jmp 0x48f3d5
      case 0x48f3b8:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48f3b8: movsx dx, byte ptr [esi + 5]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 48f3bd: add dx, word ptr [edi + 0x40]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48f3c1: mov ax, word ptr [esi + 3]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 48f3c5: lea ecx, [esp + 0x20]
        R.push((R.edx >>> 0)); // 48f3c9: push edx
        R.push((R.eax >>> 0)); // 48f3ca: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 48f3cb: call 0x549ef0
        R.push((R.eax >>> 0)); // 48f3d0: push eax
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 48f3d1: lea ecx, [esp + 0x1c]
        pc = 0x48f3d5; continue;
      case 0x48f3d5:
        R.push((R.ecx >>> 0)); // 48f3d5: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 48f3d6: lea ecx, [esp + 0x18]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 48f3da: call 0x417c10
        R.push((R.esi >>> 0)); // 48f3df: push esi
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 48f3e0: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48f3e5: add esp, 4
        pc = 0x48f3e8; continue;
      case 0x48f3e8:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 48f3e8: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 48f3ec: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48f3f0: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 48f3f4: pop edi
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 48f3f5: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 48f3f7: mov dword ptr [eax + 4], ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48f3fa: mov ecx, dword ptr [esp + 0x24]
        R.esi = (R.pop()) | 0; // 48f3fe: pop esi
        /* fs */ // 48f3ff: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 48f406: add esp, 0x2c
        return R.ret(1); // 48f409: ret 4
      default: throw new Error(`f_48f340: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
