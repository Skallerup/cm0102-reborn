// 0x5335f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5335f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5335f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5335f0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 5335f0: sub esp, 8
        R.push((R.esi >>> 0)); // 5335f3: push esi
        R.push((R.edi >>> 0)); // 5335f4: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5335f5: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ecx >>> 0)) | 0; // 5335f9: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5335fb: mov eax, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5335fd: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5335ff: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 533602: mov dword ptr [esi + 4], ecx
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 533605: mov edx, dword ptr [edi + 8]
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 533608: mov dword ptr [esi + 8], edx
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 53360b: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.edi + 0x10) | 0)) | 0; // 53360e: lea ecx, [edi + 0x10]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 533611: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 533615: push ecx
        R.push((R.edx >>> 0)); // 533616: push edx
        R.ecx = (((R.esi + 0x10) | 0)) | 0; // 533617: lea ecx, [esi + 0x10]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 53361a: mov dword ptr [esi + 0xc], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 53361d: call 0x417c10
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x18) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 533622: mov ax, word ptr [edi + 0x18]
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 533626: mov word ptr [esi + 0x18], ax
        R.ecx = (R.m.u32(((R.edi + 0x1a) | 0) >>> 0)) | 0; // 53362a: mov ecx, dword ptr [edi + 0x1a]
        R.m.w32(((R.esi + 0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 53362d: mov dword ptr [esi + 0x1a], ecx
        R.edx = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 533630: mov edx, dword ptr [edi + 0x1e]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.edx >>> 0)); // 533633: mov dword ptr [esi + 0x1e], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 533636: mov al, byte ptr [edi + 0x22]
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 533639: mov byte ptr [esi + 0x22], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53363c: mov cl, byte ptr [edi + 0x23]
        R.m.w8(((R.esi + 0x23) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 53363f: mov byte ptr [esi + 0x23], cl
        R.edx = (R.m.u32(((R.edi + 0x24) | 0) >>> 0)) | 0; // 533642: mov edx, dword ptr [edi + 0x24]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 533645: mov dword ptr [esi + 0x24], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 533648: mov al, byte ptr [edi + 0x28]
        R.ecx = (((R.edi + 0x29) | 0)) | 0; // 53364b: lea ecx, [edi + 0x29]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 53364e: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 533652: push ecx
        R.push((R.edx >>> 0)); // 533653: push edx
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 533654: lea ecx, [esi + 0x29]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 533657: mov byte ptr [esi + 0x28], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 53365a: call 0x417c10
        R.eax = (((R.edi + 0x31) | 0)) | 0; // 53365f: lea eax, [edi + 0x31]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 533662: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 533666: push eax
        R.push((R.ecx >>> 0)); // 533667: push ecx
        R.ecx = (((R.esi + 0x31) | 0)) | 0; // 533668: lea ecx, [esi + 0x31]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 53366b: call 0x417c10
        R.edx = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 533670: mov edx, dword ptr [edi + 0x39]
        R.ecx = (((R.edi + 0x3e) | 0)) | 0; // 533673: lea ecx, [edi + 0x3e]
        R.m.w32(((R.esi + 0x39) | 0) >>> 0, (R.edx >>> 0)); // 533676: mov dword ptr [esi + 0x39], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 533679: mov al, byte ptr [edi + 0x3d]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 53367c: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 533680: push ecx
        R.push((R.edx >>> 0)); // 533681: push edx
        R.ecx = (((R.esi + 0x3e) | 0)) | 0; // 533682: lea ecx, [esi + 0x3e]
        R.m.w8(((R.esi + 0x3d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 533685: mov byte ptr [esi + 0x3d], al
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 533688: call 0x417c10
        R.eax = (((R.edi + 0x46) | 0)) | 0; // 53368d: lea eax, [edi + 0x46]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 533690: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 533694: push eax
        R.push((R.ecx >>> 0)); // 533695: push ecx
        R.ecx = (((R.esi + 0x46) | 0)) | 0; // 533696: lea ecx, [esi + 0x46]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 533699: call 0x417c10
        R.edx = (R.m.u32(((R.edi + 0x4e) | 0) >>> 0)) | 0; // 53369e: mov edx, dword ptr [edi + 0x4e]
        R.m.w32(((R.esi + 0x4e) | 0) >>> 0, (R.edx >>> 0)); // 5336a1: mov dword ptr [esi + 0x4e], edx
        R.eax = (R.m.u32(((R.edi + 0x52) | 0) >>> 0)) | 0; // 5336a4: mov eax, dword ptr [edi + 0x52]
        R.m.w32(((R.esi + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 5336a7: mov dword ptr [esi + 0x52], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x56) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336aa: mov cl, byte ptr [edi + 0x56]
        R.m.w8(((R.esi + 0x56) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5336ad: mov byte ptr [esi + 0x56], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x57) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336b0: mov dl, byte ptr [edi + 0x57]
        R.m.w8(((R.esi + 0x57) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5336b3: mov byte ptr [esi + 0x57], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336b6: mov al, byte ptr [edi + 0x58]
        R.m.w8(((R.esi + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5336b9: mov byte ptr [esi + 0x58], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336bc: mov cl, byte ptr [edi + 0x59]
        R.m.w8(((R.esi + 0x59) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5336bf: mov byte ptr [esi + 0x59], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336c2: mov dl, byte ptr [edi + 0x5a]
        R.m.w8(((R.esi + 0x5a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5336c5: mov byte ptr [esi + 0x5a], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336c8: mov al, byte ptr [edi + 0x5b]
        R.m.w8(((R.esi + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5336cb: mov byte ptr [esi + 0x5b], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336ce: mov cl, byte ptr [edi + 0x5c]
        R.m.w8(((R.esi + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5336d1: mov byte ptr [esi + 0x5c], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336d4: mov dl, byte ptr [edi + 0x5d]
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5336d7: mov byte ptr [esi + 0x5d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336da: mov al, byte ptr [edi + 0x5e]
        R.m.w8(((R.esi + 0x5e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5336dd: mov byte ptr [esi + 0x5e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336e0: mov cl, byte ptr [edi + 0x5f]
        R.m.w8(((R.esi + 0x5f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5336e3: mov byte ptr [esi + 0x5f], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x60) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336e6: mov dl, byte ptr [edi + 0x60]
        R.m.w8(((R.esi + 0x60) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5336e9: mov byte ptr [esi + 0x60], dl
        R.eax = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5336ec: mov eax, dword ptr [edi + 0x61]
        R.m.w32(((R.esi + 0x61) | 0) >>> 0, (R.eax >>> 0)); // 5336ef: mov dword ptr [esi + 0x61], eax
        R.ecx = (R.m.u32(((R.edi + 0x65) | 0) >>> 0)) | 0; // 5336f2: mov ecx, dword ptr [edi + 0x65]
        R.m.w32(((R.esi + 0x65) | 0) >>> 0, (R.ecx >>> 0)); // 5336f5: mov dword ptr [esi + 0x65], ecx
        R.edx = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5336f8: mov edx, dword ptr [edi + 0x69]
        R.m.w32(((R.esi + 0x69) | 0) >>> 0, (R.edx >>> 0)); // 5336fb: mov dword ptr [esi + 0x69], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5336fe: mov al, byte ptr [edi + 0x6d]
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 533701: mov byte ptr [esi + 0x6d], al
        R.eax = ((R.esi >>> 0)) | 0; // 533704: mov eax, esi
        R.edi = (R.pop()) | 0; // 533706: pop edi
        R.esi = (R.pop()) | 0; // 533707: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 533708: add esp, 8
        return R.ret(1); // 53370b: ret 4
      default: throw new Error(`f_5335f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
