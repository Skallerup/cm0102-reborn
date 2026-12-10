// 0x93dd90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 944350=1, 9443a0=2, 947998=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93dd90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93dd90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93dd90:
        R.push((R.ebp >>> 0)); // 93dd90: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 93dd91: mov ebp, esp
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93dd93: mov eax, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 93dd96: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 93dd97: xor esi, esi
        R.push((R.edi >>> 0)); // 93dd99: push edi
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93dd9a: cmp eax, esi
        if (!R.zf) { pc = 0x93ddad; continue; } // 93dd9c: jne 0x93ddad
        pc = 0x93dd9e; continue;
      case 0x93dd9e:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93dd9e: mov eax, dword ptr [ebp + 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, 0x2710); // 93dda1: mov dword ptr [eax], 0x2710
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93dda7: xor eax, eax
        R.edi = (R.pop()) | 0; // 93dda9: pop edi
        R.esi = (R.pop()) | 0; // 93ddaa: pop esi
        R.ebp = (R.pop()) | 0; // 93ddab: pop ebp
        return R.ret(0); // 93ddac: ret 
      case 0x93ddad:
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 93ddad: add eax, 0x10
        R.push((R.esi >>> 0)); // 93ddb0: push esi
        R.push((R.eax >>> 0)); // 93ddb1: push eax
        R.call(0x947998, { n: 2, thisEcx: false, calleeClean: false }); // 93ddb2: call 0x947998
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 93ddb7: mov ecx, dword ptr [ebp + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ddba: add esp, 8
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 93ddbd: cmp eax, esi
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 93ddbf: mov dword ptr [ecx], eax
        if (!R.zf) { pc = 0x93de59; continue; } // 93ddc1: jne 0x93de59
        pc = 0x93ddc7; continue;
      case 0x93ddc7:
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93ddc7: mov edi, dword ptr [ebp + 8]
        R.push(0x5ed); // 93ddca: push 0x5ed
        R.push((R.edi >>> 0)); // 93ddcf: push edi
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93ddd0: call 0x9443a0
        R.edx = ((R.eax >>> 0)) | 0; // 93ddd5: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 93ddd7: mov eax, dword ptr [ebp + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93ddda: add esp, 8
        R.ecx = (0x95) | 0; // 93dddd: mov ecx, 0x95
        R.m.w32(((R.edx + 0x139) | 0) >>> 0, (R.eax >>> 0)); // 93dde2: mov dword ptr [edx + 0x139], eax
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 93dde8: mov dword ptr [edx + 4], edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 93ddeb: or eax, 0xffffffff
        R.edi = (((R.edx + 0x141) | 0)) | 0; // 93ddee: lea edi, [edx + 0x141]
        R.m.w32(((R.edx) | 0) >>> 0, 0x5a1234a5); // 93ddf4: mov dword ptr [edx], 0x5a1234a5
        R.m.w32(((R.edx + 0x5e9) | 0) >>> 0, 0xa5fedc5a); // 93ddfa: mov dword ptr [edx + 0x5e9], 0xa5fedc5a
        R.m.w32(((R.edx + 0xc8) | 0) >>> 0, (R.esi >>> 0)); // 93de04: mov dword ptr [edx + 0xc8], esi
        R.m.w16(((R.edx + 0xcc) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 93de0a: mov word ptr [edx + 0xcc], si
        R.m.w32(((R.edx + 0x13d) | 0) >>> 0, (R.esi >>> 0)); // 93de11: mov dword ptr [edx + 0x13d], esi
        R.m.w32(((R.edx + 0xda) | 0) >>> 0, (R.esi >>> 0)); // 93de17: mov dword ptr [edx + 0xda], esi
        R.m.w32(((R.edx + 0xde) | 0) >>> 0, (R.esi >>> 0)); // 93de1d: mov dword ptr [edx + 0xde], esi
        R.m.w32(((R.edx + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 93de23: mov dword ptr [edx + 0x20], esi
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 93de26: mov dword ptr [edx + 0x24], esi
        R.m.w32(((R.edx + 0x12a) | 0) >>> 0, (R.eax >>> 0)); // 93de29: mov dword ptr [edx + 0x12a], eax
        R.m.w32(((R.edx + 0x126) | 0) >>> 0, (R.eax >>> 0)); // 93de2f: mov dword ptr [edx + 0x126], eax
        R.str('rep stosd'); // 93de35: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.edx + 0x139) | 0) >>> 0)) | 0; // 93de37: mov ecx, dword ptr [edx + 0x139]
        R.eax = (0xffff) | 0; // 93de3d: mov eax, 0xffff
        R.m.w16(((R.ecx + 0x30) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93de42: mov word ptr [ecx + 0x30], ax
        R.ecx = (R.m.u32(((R.edx + 0x139) | 0) >>> 0)) | 0; // 93de46: mov ecx, dword ptr [edx + 0x139]
        R.m.w16(((R.ecx + 0x32) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 93de4c: mov word ptr [ecx + 0x32], ax
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 93de50: mov dword ptr [edx + 0x18], esi
        R.eax = ((R.edx >>> 0)) | 0; // 93de53: mov eax, edx
        R.edi = (R.pop()) | 0; // 93de55: pop edi
        R.esi = (R.pop()) | 0; // 93de56: pop esi
        R.ebp = (R.pop()) | 0; // 93de57: pop ebp
        return R.ret(0); // 93de58: ret 
      case 0x93de59:
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 93de59: mov edx, dword ptr [ebp + 8]
        R.push((R.edx >>> 0)); // 93de5c: push edx
        R.call(0x944350, { n: 1, thisEcx: false, calleeClean: false }); // 93de5d: call 0x944350
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93de62: add esp, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93de65: xor eax, eax
        R.edi = (R.pop()) | 0; // 93de67: pop edi
        R.esi = (R.pop()) | 0; // 93de68: pop esi
        R.ebp = (R.pop()) | 0; // 93de69: pop ebp
        return R.ret(0); // 93de6a: ret 
      default: throw new Error(`f_93dd90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
