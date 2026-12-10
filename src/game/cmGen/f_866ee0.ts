// 0x866ee0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549c90=1, 7c6830=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_866ee0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x866ee0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x866ee0:
        R.push((R.ebx >>> 0)); // 866ee0: push ebx
        R.push((R.esi >>> 0)); // 866ee1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 866ee2: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 866ee4: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 866ee6: mov eax, dword ptr [esi]
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 866ee8: mov byte ptr [esi + 0x44], bl
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 866eeb: mov byte ptr [esi + 0x4e], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 866eee: mov dword ptr [esi + 0x45], ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 866ef1: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 866ef4: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 866ef7: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 866efa: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 866eff: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 866f02: push ecx
        R.call(0x549c90, { n: 1, thisEcx: false, calleeClean: false }); // 866f03: call 0x549c90
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 866f08: mov eax, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 866f0c: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 866f0f: cmp eax, ebx
        R.m.w32(((R.esi + 0x40) | 0) >>> 0, (R.ebx >>> 0)); // 866f11: mov dword ptr [esi + 0x40], ebx
        R.m.w8(((R.esi + 0x4e) | 0) >>> 0, 0x4); // 866f14: mov byte ptr [esi + 0x4e], 4
        R.m.w8(((R.esi + 0x3f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 866f18: mov byte ptr [esi + 0x3f], bl
        R.m.w8(((R.esi + 0x3e) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 866f1b: mov byte ptr [esi + 0x3e], bl
        if (R.zf) { pc = 0x866f58; continue; } // 866f1e: je 0x866f58
        pc = 0x866f20; continue;
      case 0x866f20:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 866f20: mov ecx, dword ptr [eax + 0x53]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 866f23: cmp ecx, ebx
        if (R.zf) { pc = 0x866f58; continue; } // 866f25: je 0x866f58
        pc = 0x866f27; continue;
      case 0x866f27:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866f27: mov dl, byte ptr [ecx + 0x77]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 866f2a: mov ecx, dword ptr [0xb74350]
        R.push((R.ebx >>> 0)); // 866f30: push ebx
        R.push((R.edx >>> 0)); // 866f31: push edx
        R.push((R.eax >>> 0)); // 866f32: push eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 866f33: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 866f37: push eax
        R.call(0x7c6830, { n: 4, thisEcx: true, calleeClean: true }); // 866f38: call 0x7c6830
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 866f3d: cmp al, 0xa
        R.ecx = (0xa) | 0; // 866f3f: mov ecx, 0xa
        if (!R.cLE) { pc = 0x866f49; continue; } // 866f44: jg 0x866f49
        pc = 0x866f46; continue;
      case 0x866f46:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 866f46: movsx ecx, al
        pc = 0x866f49; continue;
      case 0x866f49:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 866f49: mov al, byte ptr [esi + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 866f4c: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 866f4e: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 866f50: and dl, 0xf
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 866f53: xor dl, al
        R.m.w8(((R.esi + 0x4f) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 866f55: mov byte ptr [esi + 0x4f], dl
        pc = 0x866f58; continue;
      case 0x866f58:
        R.esi = (R.pop()) | 0; // 866f58: pop esi
        R.ebx = (R.pop()) | 0; // 866f59: pop ebx
        return R.ret(2); // 866f5a: ret 8
      default: throw new Error(`f_866ee0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
