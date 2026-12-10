// 0x7c6ca0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7c6a30=4tc, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c6ca0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c6ca0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c6ca0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7c6ca0: sub esp, 8
        R.push((R.ebx >>> 0)); // 7c6ca3: push ebx
        R.push((R.esi >>> 0)); // 7c6ca4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7c6ca5: mov esi, ecx
        R.push((R.edi >>> 0)); // 7c6ca7: push edi
        R.eax = (R.m.u32(((R.esi + 0x3c) | 0) >>> 0)) | 0; // 7c6ca8: mov eax, dword ptr [esi + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6cab: test eax, eax
        if (!R.zf) { pc = 0x7c6cd3; continue; } // 7c6cad: jne 0x7c6cd3
        pc = 0x7c6caf; continue;
      case 0x7c6caf:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c6caf: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c6cb3: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c6cb7: mov edx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 7c6cbb: push eax
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c6cbc: mov eax, dword ptr [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 7c6cc0: push ecx
        R.push((R.edx >>> 0)); // 7c6cc1: push edx
        R.push((R.eax >>> 0)); // 7c6cc2: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7c6cc3: mov ecx, esi
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7c6cc5: call 0x7c6a30
        R.edi = (R.pop()) | 0; // 7c6cca: pop edi
        R.esi = (R.pop()) | 0; // 7c6ccb: pop esi
        R.ebx = (R.pop()) | 0; // 7c6ccc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c6ccd: add esp, 8
        return R.ret(4); // 7c6cd0: ret 0x10
      case 0x7c6cd3:
        R.edx = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7c6cd3: mov edx, dword ptr [esi + 0x44]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c6cd6: mov edi, dword ptr [esp + 0x18]
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c6cda: mov ebx, dword ptr [esp + 0x1c]
        R.push(0x7c6d40); // 7c6cde: push 0x7c6d40
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c6ce3: mov ecx, dword ptr [edi]
        R.push(0x6); // 7c6ce5: push 6
        R.push((R.edx >>> 0)); // 7c6ce7: push edx
        R.push((R.eax >>> 0)); // 7c6ce8: push eax
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7c6ce9: lea eax, [esp + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c6ced: mov dword ptr [esp + 0x1c], ecx
        R.push((R.eax >>> 0)); // 7c6cf1: push eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c6cf2: mov byte ptr [esp + 0x24], bl
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7c6cf6: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c6cfb: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c6cfe: test eax, eax
        if (R.zf) { pc = 0x7c6d22; continue; } // 7c6d00: je 0x7c6d22
        pc = 0x7c6d02; continue;
      case 0x7c6d02:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6d02: mov cl, byte ptr [esp + 0x20]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c6d06: mov bl, byte ptr [eax + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c6d09: add bl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c6d0b: mov cl, bl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c6d0d: mov byte ptr [eax + 5], bl
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7c6d10: cmp cl, 0xa
        if (R.cLE) { pc = 0x7c6d35; continue; } // 7c6d13: jle 0x7c6d35
        pc = 0x7c6d15; continue;
      case 0x7c6d15:
        R.edi = (R.pop()) | 0; // 7c6d15: pop edi
        R.esi = (R.pop()) | 0; // 7c6d16: pop esi
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0xa); // 7c6d17: mov byte ptr [eax + 5], 0xa
        R.ebx = (R.pop()) | 0; // 7c6d1b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c6d1c: add esp, 8
        return R.ret(4); // 7c6d1f: ret 0x10
      case 0x7c6d22:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c6d22: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c6d26: mov eax, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 7c6d2a: push edx
        R.push((R.eax >>> 0)); // 7c6d2b: push eax
        R.push((R.ebx >>> 0)); // 7c6d2c: push ebx
        R.push((R.edi >>> 0)); // 7c6d2d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7c6d2e: mov ecx, esi
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7c6d30: call 0x7c6a30
        pc = 0x7c6d35; continue;
      case 0x7c6d35:
        R.edi = (R.pop()) | 0; // 7c6d35: pop edi
        R.esi = (R.pop()) | 0; // 7c6d36: pop esi
        R.ebx = (R.pop()) | 0; // 7c6d37: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c6d38: add esp, 8
        return R.ret(4); // 7c6d3b: ret 0x10
      default: throw new Error(`f_7c6ca0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
