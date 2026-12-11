// 0x56c2a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 49ee70=1tc, 518640=0t, 518790=0t, 51fc00=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56c2a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56c2a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56c2a0:
        R.push(0xffffffff); // 56c2a0: push -1
        R.push(0x9581a9); // 56c2a2: push 0x9581a9
        R.eax = (0) | 0; // 56c2a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 56c2ad: push eax
        /* fs */ // 56c2ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 56c2b5: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 56c2bb: push ebx
        R.push((R.esi >>> 0)); // 56c2bc: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56c2bd: mov esi, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 56c2bf: mov dword ptr [esp + 0xc], esi
        R.call(0x518640, { n: 0, thisEcx: true, calleeClean: false }); // 56c2c3: call 0x518640
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 56c2c8: mov ecx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x220) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 56c2cf: mov ax, word ptr [esp + 0x220]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56c2d7: xor ebx, ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 56c2d9: mov dword ptr [esi + 4], ecx
        R.push(0x1); // 56c2dc: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 56c2de: mov ecx, esi
        R.m.w32(((R.esp + 0x21c) | 0) >>> 0, (R.ebx >>> 0)); // 56c2e0: mov dword ptr [esp + 0x21c], ebx
        R.m.w32(((R.esi) | 0) >>> 0, 0x969934); // 56c2e7: mov dword ptr [esi], 0x969934
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56c2ed: mov word ptr [esi + 0x40], ax
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c2f1: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0x44) | 0) >>> 0, 0xff); // 56c2f7: mov byte ptr [esi + 0x44], 0xff
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.ebx >>> 0)); // 56c2fb: mov dword ptr [esi + 0x2c], ebx
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 56c2fe: mov dword ptr [esi + 0x30], 0xffffffff
        R.m.w8(((R.esi + 0x42) | 0) >>> 0, 0x1); // 56c305: mov byte ptr [esi + 0x42], 1
        R.m.w8(((R.esi + 0x50) | 0) >>> 0, 0x9); // 56c309: mov byte ptr [esi + 0x50], 9
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c30d: mov byte ptr [esi + 0xb1], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 56c313: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c316: mov byte ptr [esi + 0xb2], bl
        R.call(0x51fc00, { n: 1, thisEcx: true, calleeClean: true }); // 56c31c: call 0x51fc00
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56c321: test eax, eax
        if (!R.zf) { pc = 0x56c45c; continue; } // 56c323: jne 0x56c45c
        pc = 0x56c329; continue;
      case 0x56c329:
        R.push(0x6); // 56c329: push 6
        R.push(0x5c); // 56c32b: push 0x5c
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x5c); // 56c32d: mov word ptr [esi + 0x3e], 0x5c
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 56c333: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56c338: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56c33b: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56c33d: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56c375; continue; } // 56c343: jne 0x56c375
        pc = 0x56c345; continue;
      case 0x56c345:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56c345: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56c349: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 56c350: push edx
        R.push((R.eax >>> 0)); // 56c351: push eax
        R.push((R.ebx >>> 0)); // 56c352: push ebx
        R.push((R.ebx >>> 0)); // 56c353: push ebx
        R.push(0x9c4224); // 56c354: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c359: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c35e: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56c361: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56c365: lea edx, [esp + 0x110]
        R.push(0x50); // 56c36c: push 0x50
        R.push((R.ecx >>> 0)); // 56c36e: push ecx
        R.push((R.edx >>> 0)); // 56c36f: push edx
        pc = 0x56c42e; continue; // 56c370: jmp 0x56c42e
      case 0x56c375:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56c375: mov eax, dword ptr [esi]
        R.ecx = (((R.esi + 0x3a) | 0)) | 0; // 56c377: lea ecx, [esi + 0x3a]
        R.push((R.ebx >>> 0)); // 56c37a: push ebx
        R.edx = (((R.esi + 0x3c) | 0)) | 0; // 56c37b: lea edx, [esi + 0x3c]
        R.push((R.ecx >>> 0)); // 56c37e: push ecx
        R.push((R.edx >>> 0)); // 56c37f: push edx
        R.push(0xffffffff); // 56c380: push -1
        R.ecx = ((R.esi >>> 0)) | 0; // 56c382: mov ecx, esi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, 0xf4240); // 56c384: mov dword ptr [esi + 0x28], 0xf4240
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 56c38b: call dword ptr [eax + 0x3c]
        R.ecx = ((R.esi >>> 0)) | 0; // 56c38e: mov ecx, esi
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.eax >>> 0)); // 56c390: mov dword ptr [esi + 0xa3], eax
        R.call(0x518790, { n: 0, thisEcx: true, calleeClean: false }); // 56c396: call 0x518790
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56c39b: test eax, eax
        if (!R.cL) { pc = 0x56c3cc; continue; } // 56c39d: jge 0x56c3cc
        pc = 0x56c39f; continue;
      case 0x56c39f:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56c39f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56c3a6: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 56c3aa: push eax
        R.push((R.ecx >>> 0)); // 56c3ab: push ecx
        R.push((R.ebx >>> 0)); // 56c3ac: push ebx
        R.push((R.ebx >>> 0)); // 56c3ad: push ebx
        R.push(0x9c4224); // 56c3ae: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c3b3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c3b8: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56c3bb: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56c3c2: lea eax, [esp + 0x10]
        R.push(0x5e); // 56c3c6: push 0x5e
        R.push((R.edx >>> 0)); // 56c3c8: push edx
        R.push((R.eax >>> 0)); // 56c3c9: push eax
        pc = 0x56c42e; continue; // 56c3ca: jmp 0x56c42e
      case 0x56c3cc:
        R.push(0x5ce); // 56c3cc: push 0x5ce
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 56c3d1: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56c3d6: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56c3d9: mov dword ptr [esp + 8], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56c3dd: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, 0x1); // 56c3df: mov byte ptr [esp + 0x218], 1
        if (R.zf) { pc = 0x56c3f3; continue; } // 56c3e7: je 0x56c3f3
        pc = 0x56c3e9; continue;
      case 0x56c3e9:
        R.push((R.esi >>> 0)); // 56c3e9: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 56c3ea: mov ecx, eax
        R.call(0x49ee70, { n: 1, thisEcx: true, calleeClean: true }); // 56c3ec: call 0x49ee70
        pc = 0x56c3f5; continue; // 56c3f1: jmp 0x56c3f5
      case 0x56c3f3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56c3f3: xor eax, eax
        pc = 0x56c3f5; continue;
      case 0x56c3f5:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56c3f5: cmp eax, ebx
        R.m.w8(((R.esp + 0x218) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56c3f7: mov byte ptr [esp + 0x218], bl
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 56c3fe: mov dword ptr [esi + 8], eax
        if (!R.zf) { pc = 0x56c45c; continue; } // 56c401: jne 0x56c45c
        pc = 0x56c403; continue;
      case 0x56c403:
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 56c403: lea ecx, [esp + 0x110]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56c40a: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 56c40e: push ecx
        R.push((R.edx >>> 0)); // 56c40f: push edx
        R.push((R.ebx >>> 0)); // 56c410: push ebx
        R.push((R.ebx >>> 0)); // 56c411: push ebx
        R.push(0x9c4224); // 56c412: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56c417: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56c41c: add esp, 0x14
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56c41f: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56c426: lea ecx, [esp + 0x10]
        R.push(0x65); // 56c42a: push 0x65
        R.push((R.eax >>> 0)); // 56c42c: push eax
        R.push((R.ecx >>> 0)); // 56c42d: push ecx
        pc = 0x56c42e; continue;
      case 0x56c42e:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56c42e: call 0x90d130
        R.push((R.eax >>> 0)); // 56c433: push eax
        R.push(0x9870e8); // 56c434: push 0x9870e8
        R.push(0xae24d0); // 56c439: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56c43e: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56c443: push ebx
        R.push(0xae24d0); // 56c444: push 0xae24d0
        R.push(0x9870e0); // 56c449: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56c44e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56c453: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56c456: mov dword ptr [0xb67a34], ebx
        pc = 0x56c45c; continue;
      case 0x56c45c:
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 56c45c: mov ecx, dword ptr [esp + 0x210]
        R.eax = ((R.esi >>> 0)) | 0; // 56c463: mov eax, esi
        R.esi = (R.pop()) | 0; // 56c465: pop esi
        R.ebx = (R.pop()) | 0; // 56c466: pop ebx
        /* fs */ // 56c467: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 56c46e: add esp, 0x214
        return R.ret(2); // 56c474: ret 8
      default: throw new Error(`f_56c2a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
