// 0x5ee4a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ee4a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ee4a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ee4a0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ee4a0: mov edx, dword ptr [esp + 4]
        R.eax = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 5ee4a4: mov eax, dword ptr [ecx + 0xc]
        R.push((R.esi >>> 0)); // 5ee4a7: push esi
        R.esi = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ee4a8: mov esi, dword ptr [esp + 0x40]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4ac: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5ee4ae: mov edx, dword ptr [esp + 0xc]
        R.eax = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 5ee4b2: mov eax, dword ptr [ecx + 0x10]
        R.push((R.edi >>> 0)); // 5ee4b5: push edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4b6: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ee4b8: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.ecx + 0x14) | 0) >>> 0)) | 0; // 5ee4bc: mov eax, dword ptr [ecx + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 5ee4bf: mov edi, dword ptr [esp + 0x54]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4c3: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ee4c5: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.ecx + 0x18) | 0) >>> 0)) | 0; // 5ee4c9: mov eax, dword ptr [ecx + 0x18]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4cc: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5ee4ce: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 5ee4d2: mov eax, dword ptr [ecx + 0x1c]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4d5: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee4d7: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 5ee4db: mov eax, dword ptr [ecx + 0x20]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4de: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5ee4e0: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.ecx + 0x24) | 0) >>> 0)) | 0; // 5ee4e4: mov eax, dword ptr [ecx + 0x24]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4e7: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5ee4e9: mov edx, dword ptr [esp + 0x28]
        R.eax = (R.m.u32(((R.ecx + 0x38) | 0) >>> 0)) | 0; // 5ee4ed: mov eax, dword ptr [ecx + 0x38]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee4f0: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ee4f2: mov edx, dword ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee4f6: mov ax, word ptr [ecx + 0x72]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee4fa: mov word ptr [edx], ax
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ee4fd: mov edx, dword ptr [esp + 0x30]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x74) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee501: mov ax, word ptr [ecx + 0x74]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee505: mov word ptr [edx], ax
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5ee508: mov edx, dword ptr [esp + 0x34]
        R.eax = (R.m.u32(((R.ecx + 0x3c) | 0) >>> 0)) | 0; // 5ee50c: mov eax, dword ptr [ecx + 0x3c]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee50f: mov dword ptr [edx], eax
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ee511: mov edx, dword ptr [esp + 0x38]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x76) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee515: mov ax, word ptr [ecx + 0x76]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee519: mov word ptr [edx], ax
        R.edx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ee51c: mov edx, dword ptr [esp + 0x3c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee520: mov ax, word ptr [ecx + 0x78]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee524: mov word ptr [edx], ax
        R.edx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5ee527: mov edx, dword ptr [esp + 0x40]
        R.eax = (((R.ecx + 0x80) | 0)) | 0; // 5ee52b: lea eax, [ecx + 0x80]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 5ee531: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.ecx + 0x40) | 0) >>> 0)) | 0; // 5ee533: mov eax, dword ptr [ecx + 0x40]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5ee536: mov dword ptr [esi], eax
        R.esi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 5ee538: mov esi, dword ptr [esp + 0x48]
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 5ee53c: mov eax, dword ptr [ecx + 8]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5ee53f: mov dword ptr [esi], eax
        R.esi = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 5ee541: mov esi, dword ptr [esp + 0x4c]
        R.eax = (R.m.u32(((R.ecx + 0x48) | 0) >>> 0)) | 0; // 5ee545: mov eax, dword ptr [ecx + 0x48]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5ee548: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 5ee54a: mov eax, dword ptr [esp + 0x50]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ecx + 0x7a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee54e: mov si, word ptr [ecx + 0x7a]
        R.m.w16(((R.eax) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 5ee552: mov word ptr [eax], si
        R.esi = (R.m.u32(((R.ecx + 0x54) | 0) >>> 0)) | 0; // 5ee555: mov esi, dword ptr [ecx + 0x54]
        R.m.w32(((R.edi) | 0) >>> 0, (R.esi >>> 0)); // 5ee558: mov dword ptr [edi], esi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee55a: mov ax, word ptr [eax]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5ee55d: cmp ax, 0xffff
        if (R.zf) { pc = 0x5ee588; continue; } // 5ee561: je 0x5ee588
        pc = 0x5ee563; continue;
      case 0x5ee563:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ee563: movsx eax, ax
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 5ee566: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x6, 32)) | 0; // 5ee569: shl esi, 6
        R.esi = (R.sub((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee56c: sub esi, eax
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 5ee56e: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee571: add esi, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5ee573: mov eax, dword ptr [ecx]
        R.sub(R.m.u16(((R.esi + R.eax + 0x20e) | 0) >>> 0), 0xffff, 16); // 5ee575: cmp word ptr [esi + eax + 0x20e], -1
        if (R.zf) { pc = 0x5ee588; continue; } // 5ee57e: je 0x5ee588
        pc = 0x5ee580; continue;
      case 0x5ee580:
        R.ecx = (R.add((R.ecx >>> 0), 0x85, 32)) | 0; // 5ee580: add ecx, 0x85
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5ee586: mov dword ptr [edx], ecx
        pc = 0x5ee588; continue;
      case 0x5ee588:
        R.edi = (R.pop()) | 0; // 5ee588: pop edi
        R.esi = (R.pop()) | 0; // 5ee589: pop esi
        return R.ret(19); // 5ee58a: ret 0x4c
      default: throw new Error(`f_5ee4a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
