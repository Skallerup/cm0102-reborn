// 0x90e9a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5335f0=1tc, 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90e9a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90e9a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90e9a0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 90e9a0: sub esp, 8
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 90e9a3: mov eax, dword ptr [esp + 0xc]
        R.push((R.ebx >>> 0)); // 90e9a7: push ebx
        R.push((R.ebp >>> 0)); // 90e9a8: push ebp
        R.push((R.esi >>> 0)); // 90e9a9: push esi
        R.push((R.edi >>> 0)); // 90e9aa: push edi
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90e9ab: mov edi, dword ptr [esp + 0x20]
        R.esi = (((R.eax + 0xd7) | 0)) | 0; // 90e9af: lea esi, [eax + 0xd7]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90e9b5: mov eax, dword ptr [esp + 0x24]
        R.ecx = (((R.edi + R.edi * 4) | 0)) | 0; // 90e9b9: lea ecx, [edi + edi*4]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 90e9bc: mov byte ptr [esp + 0x13], 0
        R.ebx = (((R.eax * 8) | 0)) | 0; // 90e9c1: lea ebx, [eax*8]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 90e9c8: mov dword ptr [esp + 0x14], esi
        R.ebp = (((R.edi + R.ecx * 2) | 0)) | 0; // 90e9cc: lea ebp, [edi + ecx*2]
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 90e9cf: sub ebx, eax
        R.ebp = (((R.ebp + R.ebp * 4) | 0)) | 0; // 90e9d1: lea ebp, [ebp + ebp*4]
        R.ebx = (((R.ebx + R.ebx * 4) | 0)) | 0; // 90e9d5: lea ebx, [ebx + ebx*4]
        R.ebp = (R.shl((R.ebp >>> 0), 0x1, 32)) | 0; // 90e9d8: shl ebp, 1
        R.ebx = (R.shl((R.ebx >>> 0), 0x1, 32)) | 0; // 90e9da: shl ebx, 1
        pc = 0x90e9dc; continue;
      case 0x90e9dc:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90e9dc: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90e9de: test eax, eax
        if (R.zf) { pc = 0x90eaa2; continue; } // 90e9e0: je 0x90eaa2
        pc = 0x90e9e6; continue;
      case 0x90e9e6:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90e9e6: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90e9e8: mov edx, dword ptr [0xae2364]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 90e9ee: cmp ecx, edx
        if (R.cL) { pc = 0x90eaa2; continue; } // 90e9f0: jl 0x90eaa2
        pc = 0x90e9f6; continue;
      case 0x90e9f6:
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 90e9f6: sub ecx, edi
        R.sub((R.ecx >>> 0), 0x19, 32); // 90e9f8: cmp ecx, 0x19
        if (R.cL) { pc = 0x90eabb; continue; } // 90e9fb: jl 0x90eabb
        pc = 0x90ea01; continue;
      case 0x90ea01:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90ea01: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90ea05: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90ea0b: push 1
        R.push(0x1); // 90ea0d: push 1
        R.push((R.eax >>> 0)); // 90ea0f: push eax
        R.push((R.edx >>> 0)); // 90ea10: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90ea11: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90ea16: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 90ea18: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x1); // 90ea1c: push 1
        R.push(0x0); // 90ea1e: push 0
        R.push((R.eax >>> 0)); // 90ea20: push eax
        R.push((R.ecx >>> 0)); // 90ea21: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90ea22: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90ea28: call 0x896c60
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 90ea2d: mov eax, dword ptr [0xae23bc]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90ea32: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 90ea34: push edx
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 90ea35: lea ecx, [eax + ebp]
        R.call(0x5335f0, { n: 1, thisEcx: true, calleeClean: true }); // 90ea38: call 0x5335f0
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 90ea3d: mov ecx, dword ptr [0xae23bc]
        R.m.w32(((R.ecx + R.ebp) | 0) >>> 0, (R.edi >>> 0)); // 90ea43: mov dword ptr [ecx + ebp], edi
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 90ea46: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.edx + R.ebp) | 0)) | 0; // 90ea4c: lea eax, [edx + ebp]
        R.ebp = (R.add((R.ebp >>> 0), 0x6e, 32)) | 0; // 90ea4f: add ebp, 0x6e
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 90ea52: mov dword ptr [esi], eax
        R.ecx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 90ea54: mov ecx, dword ptr [0xae23c4]
        R.esi = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 90ea5a: mov esi, dword ptr [eax + 0x61]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 90ea5d: mov eax, dword ptr [esp + 0x24]
        R.edi = (((R.ebx + R.ecx) | 0)) | 0; // 90ea61: lea edi, [ebx + ecx]
        R.ecx = (0x11) | 0; // 90ea64: mov ecx, 0x11
        R.str('rep movsd'); // 90ea69: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 90ea6b: movsw word ptr es:[edi], word ptr [esi]
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 90ea6d: mov edx, dword ptr [0xae23c4]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90ea73: mov esi, dword ptr [esp + 0x20]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 90ea77: inc esi
        R.m.w32(((R.ebx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 90ea78: mov dword ptr [ebx + edx], eax
        R.ecx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 90ea7b: mov ecx, dword ptr [0xae23c4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 90ea81: mov dword ptr [esp + 0x20], esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90ea85: mov esi, dword ptr [esp + 0x14]
        R.edx = (((R.ebx + R.ecx) | 0)) | 0; // 90ea89: lea edx, [ebx + ecx]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 90ea8c: mov ecx, dword ptr [0xae23bc]
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90ea92: mov edi, dword ptr [esp + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90ea96: inc eax
        R.m.w32(((R.ecx + R.ebp + -0xd) | 0) >>> 0, (R.edx >>> 0)); // 90ea97: mov dword ptr [ecx + ebp - 0xd], edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 90ea9b: mov dword ptr [esp + 0x24], eax
        R.ebx = (R.add((R.ebx >>> 0), 0x46, 32)) | 0; // 90ea9f: add ebx, 0x46
        pc = 0x90eaa2; continue;
      case 0x90eaa2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90eaa2: mov al, byte ptr [esp + 0x13]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90eaa6: add esi, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90eaa9: inc al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 90eaab: mov dword ptr [esp + 0x14], esi
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 90eaaf: cmp al, 0x32
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 90eab1: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x90e9dc; continue; } // 90eab5: jl 0x90e9dc
        pc = 0x90eabb; continue;
      case 0x90eabb:
        R.edi = (R.pop()) | 0; // 90eabb: pop edi
        R.esi = (R.pop()) | 0; // 90eabc: pop esi
        R.ebp = (R.pop()) | 0; // 90eabd: pop ebp
        R.ebx = (R.pop()) | 0; // 90eabe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 90eabf: add esp, 8
        return R.ret(3); // 90eac2: ret 0xc
      default: throw new Error(`f_90e9a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
