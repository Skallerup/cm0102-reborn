// 0x56f040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56f040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56f040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56f040:
        R.push(0xffffffff); // 56f040: push -1
        R.push(0x958299); // 56f042: push 0x958299
        R.eax = (0) | 0; // 56f047: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 56f04d: push eax
        /* fs */ // 56f04e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 56f055: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 56f05b: push ebx
        R.push((R.esi >>> 0)); // 56f05c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56f05d: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 56f05f: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 56f063: call 0x518640
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 56f068: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56f06f: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56f077: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56f079: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 56f07c: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 56f07e: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 56f080: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969b28); // 56f087: mov dword ptr [esi], 0x969b28
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56f08d: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f091: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 56f097: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 56f09b: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 56f09e: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 56f0a5: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 56f0a9: mov byte ptr [esi + 0x50], 9
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f0ad: mov byte ptr [esi + 0xb1], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 56f0b3: mov dword ptr [esi + 0x45], ebx
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 56f0b6: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56f0bb: test eax, eax
        if (!R.zf) { pc = 0x56f20c; continue; } // 56f0bd: jne 0x56f20c
        pc = 0x56f0c3; continue;
      case 0x56f0c3:
        R.push(0x6); // 56f0c3: push 6
        R.push(0x98); // 56f0c5: push 0x98
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f0ca: mov byte ptr [esi + 0xb2], bl
        R.m.w8(((R.esi + 0xb4) | 0) >>> 0, 0x1); // 56f0d0: mov byte ptr [esi + 0xb4], 1
        R.m.w8(((R.esi + 0xb3) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f0d7: mov byte ptr [esi + 0xb3], bl
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x98); // 56f0dd: mov word ptr [esi + 0x3e], 0x98
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 56f0e3: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56f0e8: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56f0eb: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56f0ed: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56f125; continue; } // 56f0f3: jne 0x56f125
        pc = 0x56f0f5; continue;
      case 0x56f0f5:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56f0f5: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56f0f9: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 56f100: push edx
        R.push((R.eax >>> 0)); // 56f101: push eax
        R.push((R.ebx >>> 0)); // 56f102: push ebx
        R.push((R.ebx >>> 0)); // 56f103: push ebx
        R.push(0x9c42cc); // 56f104: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56f109: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56f10e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56f111: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56f115: lea edx, [esp + 0x110]
        R.push(0x63); // 56f11c: push 0x63
        R.push((R.ecx >>> 0)); // 56f11e: push ecx
        R.push((R.edx >>> 0)); // 56f11f: push edx
        pc = 0x56f1de; continue; // 56f120: jmp 0x56f1de
      case 0x56f125:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56f125: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 56f127: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 56f12a: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 56f12b: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 56f12e: push ecx
        R.push((R.edx >>> 0)); // 56f12f: push edx
        R.push(0xffffffff); // 56f130: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 56f132: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0x1e8480); // 56f134: mov dword ptr [esi + 0x28], 0x1e8480
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 56f13b: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 56f13e: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 56f140: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 56f146: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56f14b: test eax, eax
        if (!R.cL) { pc = 0x56f17c; continue; } // 56f14d: jge 0x56f17c
        pc = 0x56f14f; continue;
      case 0x56f14f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56f14f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56f156: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 56f15a: push eax
        R.push((R.ecx >>> 0)); // 56f15b: push ecx
        R.push((R.ebx >>> 0)); // 56f15c: push ebx
        R.push((R.ebx >>> 0)); // 56f15d: push ebx
        R.push(0x9c42cc); // 56f15e: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56f163: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56f168: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56f16b: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56f172: lea eax, [esp + 0x10]
        R.push(0x71); // 56f176: push 0x71
        R.push((R.edx >>> 0)); // 56f178: push edx
        R.push((R.eax >>> 0)); // 56f179: push eax
        pc = 0x56f1de; continue; // 56f17a: jmp 0x56f1de
      case 0x56f17c:
        R.push(0x5ce); // 56f17c: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 56f181: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56f186: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56f189: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56f18d: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 56f18f: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x56f1a3; continue; } // 56f197: je 0x56f1a3
        pc = 0x56f199; continue;
      case 0x56f199:
        R.push((R.esi >>> 0)); // 56f199: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 56f19a: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 56f19c: call 0x49ee70
        pc = 0x56f1a5; continue; // 56f1a1: jmp 0x56f1a5
      case 0x56f1a3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56f1a3: xor eax, eax
        pc = 0x56f1a5; continue;
      case 0x56f1a5:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56f1a5: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56f1a7: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56f1ae: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x56f20c; continue; } // 56f1b1: jne 0x56f20c
        pc = 0x56f1b3; continue;
      case 0x56f1b3:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56f1b3: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56f1ba: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 56f1be: push ecx
        R.push((R.edx >>> 0)); // 56f1bf: push edx
        R.push((R.ebx >>> 0)); // 56f1c0: push ebx
        R.push((R.ebx >>> 0)); // 56f1c1: push ebx
        R.push(0x9c42cc); // 56f1c2: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56f1c7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56f1cc: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56f1cf: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56f1d6: lea ecx, [esp + 0x10]
        R.push(0x79); // 56f1da: push 0x79
        R.push((R.eax >>> 0)); // 56f1dc: push eax
        R.push((R.ecx >>> 0)); // 56f1dd: push ecx
        pc = 0x56f1de; continue;
      case 0x56f1de:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56f1de: call 0x90d130
        R.push((R.eax >>> 0)); // 56f1e3: push eax
        R.push(0x9870e8); // 56f1e4: push 0x9870e8
        R.push(0xae24d0); // 56f1e9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56f1ee: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56f1f3: push ebx
        R.push(0xae24d0); // 56f1f4: push 0xae24d0
        R.push(0x9870e0); // 56f1f9: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56f1fe: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56f203: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56f206: mov dword ptr [0xb67a34], ebx
        pc = 0x56f20c; continue;
      case 0x56f20c:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 56f20c: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 56f213: mov eax, esi
        R.esi = (R.pop()) | 0; // 56f215: pop esi
        R.ebx = (R.pop()) | 0; // 56f216: pop ebx
        /* fs */ // 56f217: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 56f21e: add esp, 0x214
        return R.ret(2); // 56f224: ret 8
      default: throw new Error(`f_56f040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
