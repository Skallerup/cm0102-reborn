// 0x8aec90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944c5e=0, 944c64=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8aec90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8aec90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8aec90:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 8aec90: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 8aec93: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8aec94: mov ebx, dword ptr [esp + 0x1c]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 8aec98: test ebx, ebx
        R.push((R.ebp >>> 0)); // 8aec9a: push ebp
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x0); // 8aec9b: mov dword ptr [esp + 8], 0
        if (R.zf) { pc = 0x8aed67; continue; } // 8aeca3: je 0x8aed67
        pc = 0x8aeca9; continue;
      case 0x8aeca9:
        R.ebp = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8aeca9: mov ebp, dword ptr [esp + 0x24]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8aecad: test ebp, ebp
        if (R.cLE) { pc = 0x8aed67; continue; } // 8aecaf: jle 0x8aed67
        pc = 0x8aecb5; continue;
      case 0x8aecb5:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8aecb5: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8aecb9: test eax, eax
        if (!R.zf) { pc = 0x8aed43; continue; } // 8aecbb: jne 0x8aed43
        pc = 0x8aecc1; continue;
      case 0x8aecc1:
        R.push((R.esi >>> 0)); // 8aecc1: push esi
        R.push((R.edi >>> 0)); // 8aecc2: push edi
        R.esi = (((R.ecx + 0x288) | 0)) | 0; // 8aecc3: lea esi, [ecx + 0x288]
        R.edi = (((R.ecx + 0x18) | 0)) | 0; // 8aecc9: lea edi, [ecx + 0x18]
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, 0x14); // 8aeccc: mov dword ptr [esp + 0x3c], 0x14
        pc = 0x8aecd4; continue;
      case 0x8aecd4:
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xffffffff, 32); // 8aecd4: cmp dword ptr [esi], -1
        if (R.zf) { pc = 0x8aed23; continue; } // 8aecd7: je 0x8aed23
        pc = 0x8aecd9; continue;
      case 0x8aecd9:
        R.eax = ((R.edi >>> 0)) | 0; // 8aecd9: mov eax, edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8aecdb: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 8aecdd: mov dword ptr [esp + 0x14], ecx
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, 0x2); // 8aece1: mov word ptr [esp + 0x14], 2
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8aece8: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 8aeceb: mov dword ptr [esp + 0x18], edx
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 8aecef: mov ecx, dword ptr [eax + 8]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8aecf2: mov dword ptr [esp + 0x1c], ecx
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 8aecf6: mov edx, dword ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8aecf9: mov eax, dword ptr [esp + 0x30]
        R.push((R.eax >>> 0)); // 8aecfd: push eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 8aecfe: mov dword ptr [esp + 0x24], edx
        R.call(0x944c64, { n: 0, thisEcx: false, calleeClean: false }); // 8aed02: call 0x944c64
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8aed07: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 8aed09: lea ecx, [esp + 0x14]
        R.push(0x10); // 8aed0d: push 0x10
        R.push((R.ecx >>> 0)); // 8aed0f: push ecx
        R.push(0x0); // 8aed10: push 0
        R.push((R.ebp >>> 0)); // 8aed12: push ebp
        R.push((R.ebx >>> 0)); // 8aed13: push ebx
        R.push((R.edx >>> 0)); // 8aed14: push edx
        R.m.w16(((R.esp + 0x2e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 8aed15: mov word ptr [esp + 0x2e], ax
        R.call(0x944c5e, { n: 0, thisEcx: false, calleeClean: false }); // 8aed1a: call 0x944c5e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x10) | 0) >>> 0), (R.eax >>> 0), 32)); // 8aed1f: add dword ptr [esp + 0x10], eax
        pc = 0x8aed23; continue;
      case 0x8aed23:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 8aed23: mov eax, dword ptr [esp + 0x3c]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8aed27: add esi, 4
        R.edi = (R.add((R.edi >>> 0), 0x20, 32)) | 0; // 8aed2a: add edi, 0x20
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 8aed2d: dec eax
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 8aed2e: mov dword ptr [esp + 0x3c], eax
        if (!R.zf) { pc = 0x8aecd4; continue; } // 8aed32: jne 0x8aecd4
        pc = 0x8aed34; continue;
      case 0x8aed34:
        R.eax = (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) << 16 >> 16)) | 0; // 8aed34: movsx eax, word ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 8aed39: pop edi
        R.esi = (R.pop()) | 0; // 8aed3a: pop esi
        R.ebp = (R.pop()) | 0; // 8aed3b: pop ebp
        R.ebx = (R.pop()) | 0; // 8aed3c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8aed3d: add esp, 0x14
        return R.ret(6); // 8aed40: ret 0x18
      case 0x8aed43:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 8aed43: mov edx, dword ptr [esp + 0x30]
        R.push((R.edx >>> 0)); // 8aed47: push edx
        R.push((R.eax >>> 0)); // 8aed48: push eax
        R.eax = (((R.m.u16(((R.esp + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 8aed49: movsx eax, word ptr [esp + 0x3c]
        R.push(0x0); // 8aed4e: push 0
        R.push((R.ebp >>> 0)); // 8aed50: push ebp
        R.ecx = (R.m.u32(((R.ecx + R.eax * 4 + 0x288) | 0) >>> 0)) | 0; // 8aed51: mov ecx, dword ptr [ecx + eax*4 + 0x288]
        R.push((R.ebx >>> 0)); // 8aed58: push ebx
        R.push((R.ecx >>> 0)); // 8aed59: push ecx
        R.call(0x944c5e, { n: 0, thisEcx: false, calleeClean: false }); // 8aed5a: call 0x944c5e
        R.ebp = (R.pop()) | 0; // 8aed5f: pop ebp
        R.ebx = (R.pop()) | 0; // 8aed60: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8aed61: add esp, 0x14
        return R.ret(6); // 8aed64: ret 0x18
      case 0x8aed67:
        R.ebp = (R.pop()) | 0; // 8aed67: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8aed68: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8aed6a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8aed6b: add esp, 0x14
        return R.ret(6); // 8aed6e: ret 0x18
      default: throw new Error(`f_8aec90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
