// 0x57a3c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57a3c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57a3c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57a3c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57a3c0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57a3c4: sub esp, 0x200
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 57a3ca: cmp al, 0xff
        R.push((R.ebx >>> 0)); // 57a3cc: push ebx
        R.push((R.esi >>> 0)); // 57a3cd: push esi
        R.push((R.edi >>> 0)); // 57a3ce: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 57a3cf: mov edi, ecx
        if (!R.zf) { pc = 0x57a468; continue; } // 57a3d1: jne 0x57a468
        pc = 0x57a3d7; continue;
      case 0x57a3d7:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 57a3d7: mov eax, dword ptr [esp + 0x21c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57a3de: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57a3e0: cmp eax, ebx
        if (R.zf) { pc = 0x57a3e6; continue; } // 57a3e2: je 0x57a3e6
        pc = 0x57a3e4; continue;
      case 0x57a3e4:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 57a3e4: mov dword ptr [eax], ebx
        pc = 0x57a3e6; continue;
      case 0x57a3e6:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 57a3e6: mov eax, dword ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 57a3ed: mov ecx, dword ptr [esp + 0x218]
        R.push(0x68); // 57a3f4: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 57a3f6: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a3fb: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57a3fe: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 57a403: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57a405: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 57a408: cmp esi, ebx
        if (!R.zf) { pc = 0x57a476; continue; } // 57a40a: jne 0x57a476
        pc = 0x57a40c; continue;
      case 0x57a40c:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57a40c: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57a410: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 57a417: push edx
        R.push((R.eax >>> 0)); // 57a418: push eax
        R.push((R.ebx >>> 0)); // 57a419: push ebx
        R.push((R.ebx >>> 0)); // 57a41a: push ebx
        R.push(0x9c45f8); // 57a41b: push 0x9c45f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57a420: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57a425: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 57a428: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57a42c: lea edx, [esp + 0x10c]
        R.push(0x98); // 57a433: push 0x98
        R.push((R.ecx >>> 0)); // 57a438: push ecx
        R.push((R.edx >>> 0)); // 57a439: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57a43a: call 0x90d130
        R.push((R.eax >>> 0)); // 57a43f: push eax
        R.push(0x9870e8); // 57a440: push 0x9870e8
        R.push(0xae24d0); // 57a445: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57a44a: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57a44f: push ebx
        R.push(0xae24d0); // 57a450: push 0xae24d0
        R.push(0x9870e0); // 57a455: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57a45a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57a45f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57a462: mov dword ptr [0xb67a34], ebx
        pc = 0x57a468; continue;
      case 0x57a468:
        R.edi = (R.pop()) | 0; // 57a468: pop edi
        R.esi = (R.pop()) | 0; // 57a469: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57a46a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 57a46c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a46d: add esp, 0x200
        return R.ret(4); // 57a473: ret 0x10
      case 0x57a476:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57a476: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 57a47a: push eax
        R.push(0x5); // 57a47b: push 5
        R.push((R.ebx >>> 0)); // 57a47d: push ebx
        R.push(0x6); // 57a47e: push 6
        R.push(0x4); // 57a480: push 4
        R.push((R.ebx >>> 0)); // 57a482: push ebx
        R.push((R.esi >>> 0)); // 57a483: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 57a484: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 57a489: movsx ecx, word ptr [edi + 0x40]
        R.push(0x8000); // 57a48d: push 0x8000
        R.edi = (0x2) | 0; // 57a492: mov edi, 2
        R.push((R.ecx >>> 0)); // 57a497: push ecx
        R.push((R.edi >>> 0)); // 57a498: push edi
        R.push(0x4); // 57a499: push 4
        R.push((R.ebx >>> 0)); // 57a49b: push ebx
        R.push(0x7); // 57a49c: push 7
        R.push(0x18); // 57a49e: push 0x18
        R.push((R.ebx >>> 0)); // 57a4a0: push ebx
        R.push((R.esi >>> 0)); // 57a4a1: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 57a4a2: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 57a4a7: add esp, 0x40
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 57a4aa: mov word ptr [esi + 0x18], di
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 57a4ae: mov word ptr [esi + 0x1c], di
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a4b2: mov word ptr [esi + 7], bx
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a4b6: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a4ba: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x83); // 57a4be: mov word ptr [esi + 0xd], 0x83
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x8); // 57a4c4: mov byte ptr [esi + 0x17], 8
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 57a4c8: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a4ce: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 57a4d2: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a4d6: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 57a4d9: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57a4dd: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 57a4e0: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 57a4e3: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 57a4e6: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 57a4e9: mov eax, esi
        R.edi = (R.pop()) | 0; // 57a4eb: pop edi
        R.esi = (R.pop()) | 0; // 57a4ec: pop esi
        R.ebx = (R.pop()) | 0; // 57a4ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57a4ee: add esp, 0x200
        return R.ret(4); // 57a4f4: ret 0x10
      default: throw new Error(`f_57a3c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
