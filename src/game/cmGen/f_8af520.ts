// 0x8af520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 412e40=8tc, 54a110=0t, 8af660=1tc, 8afdc0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8af520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8af520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8af520:
        R.push(0xffffffff); // 8af520: push -1
        R.push(0x9637cc); // 8af522: push 0x9637cc
        R.eax = (0) | 0; // 8af527: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8af52d: push eax
        /* fs */ // 8af52e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 8af535: push ecx
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8af536: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8af53a: mov edx, dword ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 8af53e: push ebx
        R.push((R.ebp >>> 0)); // 8af53f: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8af540: mov ebp, dword ptr [esp + 0x3c]
        R.push((R.esi >>> 0)); // 8af544: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8af545: mov esi, ecx
        R.push((R.edi >>> 0)); // 8af547: push edi
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8af548: mov ecx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 8af54c: push eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8af54d: mov eax, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 8af551: push ebp
        R.push((R.ecx >>> 0)); // 8af552: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8af553: mov ecx, dword ptr [esp + 0x38]
        R.push((R.edx >>> 0)); // 8af557: push edx
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8af558: mov edx, dword ptr [esp + 0x38]
        R.push((R.eax >>> 0)); // 8af55c: push eax
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 8af55d: mov eax, dword ptr [esp + 0x38]
        R.push((R.ecx >>> 0)); // 8af561: push ecx
        R.push((R.edx >>> 0)); // 8af562: push edx
        R.push((R.eax >>> 0)); // 8af563: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8af564: mov ecx, esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 8af566: mov dword ptr [esp + 0x30], esi
        R.call(0x412e40, { n: 8, thisEcx: true, calleeClean: true }); // 8af56a: call 0x412e40
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 8af56f: xor ebx, ebx
        R.ecx = (((R.esi + 0x1d) | 0)) | 0; // 8af571: lea ecx, [esi + 0x1d]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 8af574: mov dword ptr [esp + 0x1c], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8af578: call 0x54a110
        R.edi = (((R.esi + 0x4e) | 0)) | 0; // 8af57d: lea edi, [esi + 0x4e]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 8af580: mov byte ptr [esp + 0x1c], 1
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 8af585: mov dword ptr [esp + 0x48], edi
        R.ecx = (((R.edi + 0x1f4) | 0)) | 0; // 8af589: lea ecx, [edi + 0x1f4]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8af58f: call 0x54a110
        R.ecx = (((R.edi + 0x1fc) | 0)) | 0; // 8af594: lea ecx, [edi + 0x1fc]
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x2); // 8af59a: mov byte ptr [esp + 0x1c], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8af59f: call 0x54a110
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x3c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8af5a4: mov cl, byte ptr [esp + 0x3c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8af5a8: mov dl, byte ptr [esp + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8af5ac: mov al, 3
        R.m.w8(((R.esi + 0x25) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8af5ae: mov byte ptr [esi + 0x25], cl
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8af5b1: or ecx, 0xffffffff
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8af5b4: mov byte ptr [esp + 0x1c], al
        R.m.w8(((R.esi + 0x253) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8af5b8: mov byte ptr [esi + 0x253], al
        R.m.w8(((R.esi + 0x25c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 8af5be: mov byte ptr [esi + 0x25c], dl
        R.m.w32(((R.esi) | 0) >>> 0, 0x9703f0); // 8af5c4: mov dword ptr [esi], 0x9703f0
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8af5ca: mov byte ptr [esi + 4], bl
        R.m.w32(((R.esi + 0x254) | 0) >>> 0, (R.ecx >>> 0)); // 8af5cd: mov dword ptr [esi + 0x254], ecx
        R.m.w32(((R.esi + 0x258) | 0) >>> 0, (R.ecx >>> 0)); // 8af5d3: mov dword ptr [esi + 0x258], ecx
        R.eax = (((R.esi + 0x52) | 0)) | 0; // 8af5d9: lea eax, [esi + 0x52]
        R.edx = (0x14) | 0; // 8af5dc: mov edx, 0x14
        pc = 0x8af5e1; continue;
      case 0x8af5e1:
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8af5e1: mov dword ptr [eax - 4], ecx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 8af5e4: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8af5e6: mov dword ptr [eax + 4], ecx
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8af5e9: mov dword ptr [eax + 8], ecx
        R.m.w32(((R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8af5ec: mov dword ptr [eax + 0xc], ecx
        R.m.w32(((R.eax + 0x11) | 0) >>> 0, (R.ebx >>> 0)); // 8af5ef: mov dword ptr [eax + 0x11], ebx
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 8af5f2: add eax, 0x19
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 8af5f5: dec edx
        if (!R.zf) { pc = 0x8af5e1; continue; } // 8af5f6: jne 0x8af5e1
        pc = 0x8af5f8; continue;
      case 0x8af5f8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8af5f8: mov ecx, esi
        R.m.w8(((R.esi + 0x252) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8af5fa: mov byte ptr [esi + 0x252], bl
        R.call(0x8afdc0, { n: 0, thisEcx: true, calleeClean: false }); // 8af600: call 0x8afdc0
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 8af605: cmp ebp, ebx
        if (R.zf) { pc = 0x8af611; continue; } // 8af607: je 0x8af611
        pc = 0x8af609; continue;
      case 0x8af609:
        R.push((R.ebp >>> 0)); // 8af609: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 8af60a: mov ecx, esi
        R.call(0x8af660, { n: 1, thisEcx: true, calleeClean: true }); // 8af60c: call 0x8af660
        pc = 0x8af611; continue;
      case 0x8af611:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8af611: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 8af615: mov eax, esi
        R.edi = (R.pop()) | 0; // 8af617: pop edi
        R.esi = (R.pop()) | 0; // 8af618: pop esi
        R.ebp = (R.pop()) | 0; // 8af619: pop ebp
        R.ebx = (R.pop()) | 0; // 8af61a: pop ebx
        /* fs */ // 8af61b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8af622: add esp, 0x10
        return R.ret(10); // 8af625: ret 0x28
      default: throw new Error(`f_8af520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
