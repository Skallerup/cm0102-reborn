// 0x56bab0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 522e00=15tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56bab0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56bab0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56bab0:
        R.eax = (0) | 0; // 56bab0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 56bab6: push -1
        R.push(0x95815e); // 56bab8: push 0x95815e
        R.push((R.eax >>> 0)); // 56babd: push eax
        /* fs */ // 56babe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 56bac5: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 56bacb: push ebp
        R.push((R.esi >>> 0)); // 56bacc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56bacd: mov esi, ecx
        R.push((R.edi >>> 0)); // 56bacf: push edi
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56bad0: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 56bad4: shl eax, 2
        R.push((R.eax >>> 0)); // 56bad7: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56bad8: call 0x944e46
        R.edi = ((R.eax >>> 0)) | 0; // 56badd: mov edi, eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 56badf: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56bae1: add esp, 4
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 56bae4: cmp edi, ebp
        if (!R.zf) { pc = 0x56bb1b; continue; } // 56bae6: jne 0x56bb1b
        pc = 0x56bae8; continue;
      case 0x56bae8:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 56bae8: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 56baec: lea edx, [esp + 0x218]
        R.push((R.ecx >>> 0)); // 56baf3: push ecx
        R.push((R.edx >>> 0)); // 56baf4: push edx
        R.push((R.ebp >>> 0)); // 56baf5: push ebp
        R.push((R.ebp >>> 0)); // 56baf6: push ebp
        R.push(0x9c4180); // 56baf7: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56bafc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56bb01: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 56bb04: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 56bb08: lea ecx, [esp + 0x218]
        R.push(0x2e9); // 56bb0f: push 0x2e9
        R.push((R.eax >>> 0)); // 56bb14: push eax
        R.push((R.ecx >>> 0)); // 56bb15: push ecx
        pc = 0x56bbfa; continue; // 56bb16: jmp 0x56bbfa
      case 0x56bb1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56bb1b: xor eax, eax
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 56bb1d: cmp word ptr [esi + 0x3e], bp
        if (R.cLE) { pc = 0x56bb3a; continue; } // 56bb21: jle 0x56bb3a
        pc = 0x56bb23; continue;
      case 0x56bb23:
        R.edx = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 56bb23: mov edx, dword ptr [esi + 0xb2]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 56bb29: inc eax
        R.ecx = (R.m.u32(((R.edx + R.eax * 4 + -0x4) | 0) >>> 0)) | 0; // 56bb2a: mov ecx, dword ptr [edx + eax*4 - 4]
        R.m.w32(((R.edi + R.eax * 4 + -0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56bb2e: mov dword ptr [edi + eax*4 - 4], ecx
        R.edx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56bb32: movsx edx, word ptr [esi + 0x3e]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 56bb36: cmp eax, edx
        if (R.cL) { pc = 0x56bb23; continue; } // 56bb38: jl 0x56bb23
        pc = 0x56bb3a; continue;
      case 0x56bb3a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56bb3a: mov eax, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 56bb3c: push ebx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 56bb3d: lea ecx, [esp + 0x14]
        R.push((R.ebp >>> 0)); // 56bb41: push ebp
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 56bb42: lea edx, [esp + 0x14]
        R.push((R.ecx >>> 0)); // 56bb46: push ecx
        R.push((R.edx >>> 0)); // 56bb47: push edx
        R.push((R.ebp >>> 0)); // 56bb48: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 56bb49: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 56bb4b: call dword ptr [eax + 0x3c]
        R.push(0xb2); // 56bb4e: push 0xb2
        R.ebx = ((R.eax >>> 0)) | 0; // 56bb53: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 56bb55: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56bb5a: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56bb5d: mov dword ptr [esp + 0x18], eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 56bb61: cmp eax, ebp
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 56bb63: mov dword ptr [esp + 0x424], ebp
        if (R.zf) { pc = 0x56bb9b; continue; } // 56bb6a: je 0x56bb9b
        pc = 0x56bb6c; continue;
      case 0x56bb6c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56bb6c: mov cl, byte ptr [esi + 0x51]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 56bb6f: mov edx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 56bb73: push ebp
        R.push((R.ebp >>> 0)); // 56bb74: push ebp
        R.push((R.ebp >>> 0)); // 56bb75: push ebp
        R.push((R.ebp >>> 0)); // 56bb76: push ebp
        R.push((R.ecx >>> 0)); // 56bb77: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56bb78: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 56bb7c: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56bb7d: mov edx, dword ptr [esi + 4]
        R.push(0x1); // 56bb80: push 1
        R.push((R.ebp >>> 0)); // 56bb82: push ebp
        R.push((R.ecx >>> 0)); // 56bb83: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 56bb84: mov ecx, dword ptr [esp + 0x34]
        R.push((R.ebx >>> 0)); // 56bb88: push ebx
        R.push((R.edx >>> 0)); // 56bb89: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56bb8a: mov dx, word ptr [esi + 0x3e]
        R.push((R.ecx >>> 0)); // 56bb8e: push ecx
        R.push((R.edi >>> 0)); // 56bb8f: push edi
        R.push((R.edx >>> 0)); // 56bb90: push edx
        R.push((R.esi >>> 0)); // 56bb91: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 56bb92: mov ecx, eax
        R.call(0x522e00, { n: 15, thisEcx: true, calleeClean: true }); // 56bb94: call 0x522e00
        pc = 0x56bb9d; continue; // 56bb99: jmp 0x56bb9d
      case 0x56bb9b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56bb9b: xor eax, eax
        pc = 0x56bb9d; continue;
      case 0x56bb9d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 56bb9d: mov ecx, dword ptr [esi + 0xc]
        R.push((R.edi >>> 0)); // 56bba0: push edi
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 56bba1: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 56bbac: mov dword ptr [ecx], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 56bbae: call 0x9452ca
        R.push((R.ebx >>> 0)); // 56bbb3: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 56bbb4: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 56bbb9: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56bbbc: add esp, 8
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 56bbbf: mov eax, dword ptr [edx]
        R.ebx = (R.pop()) | 0; // 56bbc1: pop ebx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 56bbc2: cmp eax, ebp
        if (!R.zf) { pc = 0x56bc2a; continue; } // 56bbc4: jne 0x56bc2a
        pc = 0x56bbc6; continue;
      case 0x56bbc6:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 56bbc6: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 56bbcd: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 56bbd4: push eax
        R.push((R.ecx >>> 0)); // 56bbd5: push ecx
        R.push((R.ebp >>> 0)); // 56bbd6: push ebp
        R.push((R.ebp >>> 0)); // 56bbd7: push ebp
        R.push(0x9c4180); // 56bbd8: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56bbdd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56bbe2: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 56bbe5: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 56bbec: lea eax, [esp + 0x318]
        R.push(0x300); // 56bbf3: push 0x300
        R.push((R.edx >>> 0)); // 56bbf8: push edx
        R.push((R.eax >>> 0)); // 56bbf9: push eax
        pc = 0x56bbfa; continue;
      case 0x56bbfa:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56bbfa: call 0x90d130
        R.push((R.eax >>> 0)); // 56bbff: push eax
        R.push(0x9870e8); // 56bc00: push 0x9870e8
        R.push(0xae24d0); // 56bc05: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56bc0a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 56bc0f: push ebp
        R.push(0xae24d0); // 56bc10: push 0xae24d0
        R.push(0x9870e0); // 56bc15: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56bc1a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56bc1f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 56bc22: mov dword ptr [0xb67a34], ebp
        pc = 0x56bc2d; continue; // 56bc28: jmp 0x56bc2d
      case 0x56bc2a:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 56bc2a: mov dword ptr [esi + 0x30], ebp
        pc = 0x56bc2d; continue;
      case 0x56bc2d:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 56bc2d: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 56bc34: pop edi
        R.esi = (R.pop()) | 0; // 56bc35: pop esi
        R.ebp = (R.pop()) | 0; // 56bc36: pop ebp
        /* fs */ // 56bc37: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 56bc3e: add esp, 0x418
        return R.ret(0); // 56bc44: ret 
      default: throw new Error(`f_56bab0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
